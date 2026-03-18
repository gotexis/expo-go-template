import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { COLORS } from '../../src/utils/theme';

export default function IntakeFormScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text variant="headlineSmall" style={styles.title}>Intake Form</Text>
      <Text style={styles.hint}>Customize this screen for your intake form fields.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 16 },
  title: { color: COLORS.primary, marginBottom: 12 },
  hint: { color: COLORS.textSecondary },
});
