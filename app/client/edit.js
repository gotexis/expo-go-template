import React, { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { TextInput, Button } from 'react-native-paper';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { saveClient, getClient } from '../../src/db/database';
import { COLORS } from '../../src/utils/theme';

export default function EditClientScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [form, setForm] = useState({ name: '', phone: '', email: '', dob: '', medical_history: '', allergies: '', medications: '', notes: '' });
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    if (id) { getClient(id).then(c => c && setForm(c)); }
  }, [id]);

  const handleSave = async () => {
    if (!form.name.trim()) return;
    setLoading(true);
    await saveClient({ ...form, id });
    setLoading(false);
    router.back();
  };

  const fields = [
    { key: 'name', label: 'Full Name *' },
    { key: 'phone', label: 'Phone', keyboard: 'phone-pad' },
    { key: 'email', label: 'Email', keyboard: 'email-address' },
    { key: 'dob', label: 'Date of Birth' },
    { key: 'medical_history', label: 'Medical History', multiline: true },
    { key: 'allergies', label: 'Allergies', multiline: true },
    { key: 'medications', label: 'Current Medications', multiline: true },
    { key: 'notes', label: 'Notes', multiline: true },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {fields.map(f => (
        <TextInput key={f.key} label={f.label} value={form[f.key] || ''} onChangeText={v => setForm(p => ({...p, [f.key]: v}))}
          mode="outlined" style={styles.input} multiline={f.multiline} numberOfLines={f.multiline ? 3 : 1}
          keyboardType={f.keyboard || 'default'} activeOutlineColor={COLORS.primary} />
      ))}
      <Button mode="contained" onPress={handleSave} loading={loading} style={styles.button}>Save Client</Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 16 },
  input: { marginBottom: 12, backgroundColor: COLORS.white },
  button: { marginTop: 8, backgroundColor: COLORS.primary },
});
