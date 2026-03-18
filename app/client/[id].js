import React, { useState, useCallback } from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { Text, Button, Card, Divider } from 'react-native-paper';
import { useRouter, useLocalSearchParams, useFocusEffect } from 'expo-router';
import { getClient } from '../../src/db/database';
import { COLORS } from '../../src/utils/theme';

export default function ClientDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [client, setClient] = useState(null);

  useFocusEffect(useCallback(() => {
    getClient(id).then(setClient);
  }, [id]));

  if (!client) return <View style={styles.container}><Text>Loading...</Text></View>;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="headlineMedium" style={styles.name}>{client.name}</Text>
          {client.phone ? <Text style={styles.detail}>📱 {client.phone}</Text> : null}
          {client.email ? <Text style={styles.detail}>✉️ {client.email}</Text> : null}
          {client.dob ? <Text style={styles.detail}>🎂 {client.dob}</Text> : null}
        </Card.Content>
      </Card>
      <Button mode="outlined" onPress={() => router.push(`/client/edit?id=${id}`)} style={styles.btn}>Edit Client</Button>
      <Divider style={styles.divider} />
      <Text variant="titleMedium" style={styles.sectionTitle}>Forms & Records</Text>
      <Button mode="contained" onPress={() => router.push(`/forms/intake?clientId=${id}`)} style={styles.btn}>Intake Form</Button>
      <Button mode="contained" onPress={() => router.push(`/forms/consent?clientId=${id}`)} style={styles.btn}>Consent Form</Button>
      <Button mode="contained" onPress={() => router.push(`/treatment/record?clientId=${id}`)} style={styles.btn}>Treatment Record</Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 16 },
  card: { marginBottom: 16, backgroundColor: COLORS.white },
  name: { color: COLORS.primary },
  detail: { color: COLORS.textSecondary, marginTop: 4 },
  btn: { marginBottom: 8 },
  divider: { marginVertical: 16 },
  sectionTitle: { color: COLORS.text, marginBottom: 12 },
});
