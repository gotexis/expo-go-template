import * as SQLite from 'expo-sqlite';
import * as Crypto from 'expo-crypto';

let db = null;

export async function getDb() {
  if (!db) {
    db = await SQLite.openDatabaseAsync('app.db');
    await initDb(db);
  }
  return db;
}

async function initDb(database) {
  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS clients (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      phone TEXT,
      email TEXT,
      dob TEXT,
      medical_history TEXT,
      allergies TEXT,
      medications TEXT,
      notes TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now')),
      synced INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS forms (
      id TEXT PRIMARY KEY,
      client_id TEXT NOT NULL,
      form_type TEXT NOT NULL,
      form_subtype TEXT,
      data TEXT NOT NULL,
      signature TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now')),
      synced INTEGER DEFAULT 0,
      FOREIGN KEY (client_id) REFERENCES clients(id)
    );

    CREATE TABLE IF NOT EXISTS treatment_records (
      id TEXT PRIMARY KEY,
      client_id TEXT NOT NULL,
      photos TEXT,
      drawing TEXT,
      notes TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now')),
      synced INTEGER DEFAULT 0,
      FOREIGN KEY (client_id) REFERENCES clients(id)
    );
  `);
}

export function generateId() {
  return Crypto.randomUUID();
}

// === Client CRUD ===
export async function getAllClients() {
  const db = await getDb();
  return db.getAllAsync('SELECT * FROM clients ORDER BY name COLLATE NOCASE ASC');
}

export async function searchClients(query) {
  const db = await getDb();
  return db.getAllAsync(
    'SELECT * FROM clients WHERE name LIKE ? OR phone LIKE ? OR email LIKE ? ORDER BY name COLLATE NOCASE ASC',
    [`%${query}%`, `%${query}%`, `%${query}%`]
  );
}

export async function getClient(id) {
  const db = await getDb();
  return db.getFirstAsync('SELECT * FROM clients WHERE id = ?', [id]);
}

export async function saveClient(client) {
  const db = await getDb();
  const id = client.id || generateId();
  await db.runAsync(
    `INSERT OR REPLACE INTO clients (id, name, phone, email, dob, medical_history, allergies, medications, notes, updated_at, synced)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'), 0)`,
    [id, client.name, client.phone, client.email, client.dob, client.medical_history, client.allergies, client.medications, client.notes]
  );
  return id;
}

export async function deleteClient(id) {
  const db = await getDb();
  await db.runAsync('DELETE FROM forms WHERE client_id = ?', [id]);
  await db.runAsync('DELETE FROM treatment_records WHERE client_id = ?', [id]);
  await db.runAsync('DELETE FROM clients WHERE id = ?', [id]);
}

// === Forms CRUD ===
export async function getClientForms(clientId, formType) {
  const db = await getDb();
  if (formType) {
    return db.getAllAsync('SELECT * FROM forms WHERE client_id = ? AND form_type = ? ORDER BY created_at DESC', [clientId, formType]);
  }
  return db.getAllAsync('SELECT * FROM forms WHERE client_id = ? ORDER BY created_at DESC', [clientId]);
}

export async function getForm(id) {
  const db = await getDb();
  return db.getFirstAsync('SELECT * FROM forms WHERE id = ?', [id]);
}

export async function saveForm(form) {
  const db = await getDb();
  const id = form.id || generateId();
  await db.runAsync(
    `INSERT OR REPLACE INTO forms (id, client_id, form_type, form_subtype, data, signature, updated_at, synced)
     VALUES (?, ?, ?, ?, ?, ?, datetime('now'), 0)`,
    [id, form.client_id, form.form_type, form.form_subtype, JSON.stringify(form.data), form.signature]
  );
  return id;
}

// === Treatment Records CRUD ===
export async function getClientTreatments(clientId) {
  const db = await getDb();
  return db.getAllAsync('SELECT * FROM treatment_records WHERE client_id = ? ORDER BY created_at DESC', [clientId]);
}

export async function saveTreatment(record) {
  const db = await getDb();
  const id = record.id || generateId();
  await db.runAsync(
    `INSERT OR REPLACE INTO treatment_records (id, client_id, photos, drawing, notes, updated_at, synced)
     VALUES (?, ?, ?, ?, ?, datetime('now'), 0)`,
    [id, record.client_id, JSON.stringify(record.photos || []), record.drawing, record.notes]
  );
  return id;
}

// === Sync helpers ===
export async function getUnsyncedRecords() {
  const db = await getDb();
  const clients = await db.getAllAsync('SELECT * FROM clients WHERE synced = 0');
  const forms = await db.getAllAsync('SELECT * FROM forms WHERE synced = 0');
  const treatments = await db.getAllAsync('SELECT * FROM treatment_records WHERE synced = 0');
  return { clients, forms, treatments };
}

export async function markSynced(table, id) {
  const db = await getDb();
  await db.runAsync(`UPDATE ${table} SET synced = 1 WHERE id = ?`, [id]);
}
