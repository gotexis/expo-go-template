import React, { useState, useCallback } from 'react';
import { View, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, Searchbar, FAB, Card } from 'react-native-paper';
import { useRouter, useFocusEffect } from 'expo-router';
import { getAllClients, searchClients } from '../../src/db/database';
import { COLORS } from '../../src/utils/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function ClientsScreen() {
  const [clients, setClients] = useState([]);
  const [search, setSearch] = useState('');
  const router = useRouter();

  const loadClients = useCallback(async () => {
    const data = search ? await searchClients(search) : await getAllClients();
    setClients(data);
  }, [search]);

  useFocusEffect(useCallback(() => { loadClients(); }, [loadClients]));

  const renderClient = ({ item }) => (
    <TouchableOpacity onPress={() => router.push(`/client/${item.id}`)}>
      <Card style={styles.card} mode="outlined">
        <Card.Content style={styles.cardContent}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{item.name?.charAt(0)?.toUpperCase() || '?'}</Text>
          </View>
          <View style={styles.info}>
            <Text variant="titleMedium" style={styles.name}>{item.name}</Text>
            {item.phone ? <Text variant="bodySmall" style={styles.detail}>{item.phone}</Text> : null}
            {item.email ? <Text variant="bodySmall" style={styles.detail}>{item.email}</Text> : null}
          </View>
          <MaterialCommunityIcons name="chevron-right" size={24} color={COLORS.textSecondary} />
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Searchbar placeholder="Search clients..." value={search} onChangeText={setSearch} style={styles.search} />
      {clients.length === 0 ? (
        <View style={styles.empty}>
          <MaterialCommunityIcons name="account-plus" size={64} color={COLORS.primaryLight} />
          <Text variant="bodyLarge" style={styles.emptyText}>No clients yet</Text>
          <Text variant="bodySmall" style={styles.emptyHint}>Tap + to add your first client</Text>
        </View>
      ) : (
        <FlatList data={clients} keyExtractor={item => item.id} renderItem={renderClient} contentContainerStyle={styles.list} />
      )}
      <FAB icon="plus" style={styles.fab} onPress={() => router.push('/client/edit')} color={COLORS.white} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  search: { margin: 16, backgroundColor: COLORS.surface },
  list: { paddingHorizontal: 16, paddingBottom: 80 },
  card: { marginBottom: 8, backgroundColor: COLORS.white },
  cardContent: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.primaryLight, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  avatarText: { fontSize: 18, fontWeight: '600', color: COLORS.primaryDark },
  info: { flex: 1 },
  name: { color: COLORS.text },
  detail: { color: COLORS.textSecondary },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { color: COLORS.textSecondary, marginTop: 12 },
  emptyHint: { color: COLORS.border },
  fab: { position: 'absolute', right: 16, bottom: 16, backgroundColor: COLORS.primary },
});
