import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button, Card } from 'react-native-paper';
import { syncAll } from '../../src/utils/cloudSync';
import { getUnsyncedRecords } from '../../src/db/database';
import { COLORS } from '../../src/utils/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function SyncScreen() {
  const [syncing, setSyncing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [pending, setPending] = useState(null);

  const checkPending = async () => {
    const { clients, forms, treatments } = await getUnsyncedRecords();
    setPending({ clients: clients.length, forms: forms.length, treatments: treatments.length });
  };

  const handleSync = async () => {
    setSyncing(true);
    setError(null);
    try {
      const count = await syncAll();
      setResult(`Synced ${count} record(s)`);
      await checkPending();
    } catch (e) {
      setError(e.message);
    } finally {
      setSyncing(false);
    }
  };

  React.useEffect(() => { checkPending(); }, []);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Card style={styles.card}>
        <Card.Content style={styles.cardContent}>
          <MaterialCommunityIcons name="cloud-sync" size={48} color={COLORS.primary} />
          <Text variant="headlineSmall" style={styles.title}>Cloud Sync</Text>
          <Text variant="bodyMedium" style={styles.subtitle}>Sync data to Cloudflare R2</Text>
        </Card.Content>
      </Card>
      {pending && (
        <Card style={styles.card}>
          <Card.Content>
            <Text variant="titleMedium">Pending</Text>
            <Text>Clients: {pending.clients}</Text>
            <Text>Forms: {pending.forms}</Text>
            <Text>Treatments: {pending.treatments}</Text>
          </Card.Content>
        </Card>
      )}
      <Button mode="contained" onPress={handleSync} loading={syncing} disabled={syncing} style={styles.button}>
        {syncing ? 'Syncing...' : 'Sync Now'}
      </Button>
      {result && <Text style={styles.success}>{result}</Text>}
      {error && <Text style={styles.error}>{error}</Text>}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 16 },
  card: { marginBottom: 16, backgroundColor: COLORS.white },
  cardContent: { alignItems: 'center', paddingVertical: 24 },
  title: { color: COLORS.text, marginTop: 12 },
  subtitle: { color: COLORS.textSecondary },
  button: { marginTop: 8, backgroundColor: COLORS.primary },
  success: { color: COLORS.success, textAlign: 'center', marginTop: 12 },
  error: { color: COLORS.error, textAlign: 'center', marginTop: 12 },
});
