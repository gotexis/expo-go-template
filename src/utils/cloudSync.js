import { S3Client, PutObjectCommand, ListObjectsV2Command } from '@aws-sdk/client-s3';
import * as FileSystem from 'expo-file-system';
import { getUnsyncedRecords, markSynced } from '../db/database';

const getS3Client = () => new S3Client({
  region: 'auto',
  endpoint: process.env.EXPO_PUBLIC_R2_ENDPOINT || process.env.R2_ENDPOINT,
  credentials: {
    accessKeyId: process.env.EXPO_PUBLIC_R2_ACCESS_KEY_ID || process.env.R2_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.EXPO_PUBLIC_R2_SECRET_ACCESS_KEY || process.env.R2_SECRET_ACCESS_KEY || '',
  },
  forcePathStyle: true,
});

const BUCKET = process.env.EXPO_PUBLIC_R2_BUCKET || process.env.R2_BUCKET || 'app-data';

export async function uploadFile(key, body, contentType = 'application/octet-stream') {
  const client = getS3Client();
  await client.send(new PutObjectCommand({
    Bucket: BUCKET,
    Key: key,
    Body: body,
    ContentType: contentType,
  }));
}

export async function syncAll() {
  const { clients, forms, treatments } = await getUnsyncedRecords();
  let synced = 0;

  for (const client of clients) {
    await uploadFile(`clients/${client.id}.json`, JSON.stringify(client), 'application/json');
    await markSynced('clients', client.id);
    synced++;
  }

  for (const form of forms) {
    await uploadFile(`forms/${form.client_id}/${form.id}.json`, JSON.stringify(form), 'application/json');
    await markSynced('forms', form.id);
    synced++;
  }

  for (const treatment of treatments) {
    await uploadFile(`treatments/${treatment.client_id}/${treatment.id}.json`, JSON.stringify(treatment), 'application/json');
    await markSynced('treatment_records', treatment.id);
    synced++;
  }

  return synced;
}

export async function uploadPhoto(clientId, photoUri) {
  const fileInfo = await FileSystem.getInfoAsync(photoUri);
  if (!fileInfo.exists) throw new Error('Photo not found');
  const base64 = await FileSystem.readAsStringAsync(photoUri, { encoding: FileSystem.EncodingType.Base64 });
  const key = `photos/${clientId}/${Date.now()}.jpg`;
  await uploadFile(key, Buffer.from(base64, 'base64'), 'image/jpeg');
  return key;
}
