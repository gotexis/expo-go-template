import { Tabs } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../../src/utils/theme';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: COLORS.primary,
      tabBarInactiveTintColor: COLORS.textSecondary,
      tabBarStyle: { backgroundColor: COLORS.white, borderTopColor: COLORS.border },
      headerStyle: { backgroundColor: COLORS.white },
      headerTintColor: COLORS.primary,
      headerTitleStyle: { color: COLORS.text, fontWeight: '600' },
    }}>
      <Tabs.Screen name="index" options={{
        title: 'Clients',
        tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="account-group" size={size} color={color} />,
      }} />
      <Tabs.Screen name="sync" options={{
        title: 'Sync',
        tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="cloud-sync" size={size} color={color} />,
      }} />
    </Tabs>
  );
}
