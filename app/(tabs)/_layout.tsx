import { Tabs } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Gift, UserRound, Settings } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useStore } from '@/lib/StoreContext';
import { TELEGRAM } from '@/lib/theme';

function TabIcon({ color, children }: { color: unknown; children: React.ReactNode }) {
  return <View style={styles.iconWrap}>{children}</View>;
}

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const { data } = useStore();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: TELEGRAM.blue,
        tabBarInactiveTintColor: TELEGRAM.textMuted,
        tabBarStyle: {
          backgroundColor: TELEGRAM.surface,
          borderTopColor: TELEGRAM.divider,
          borderTopWidth: 1,
          height: 60 + insets.bottom,
          paddingBottom: insets.bottom,
          paddingTop: 8,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        sceneStyle: { backgroundColor: TELEGRAM.background },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Подарки',
          tabBarIcon: ({ color }) => (
            <TabIcon color={color}>
              <Gift size={24} color={color as string} strokeWidth={2} />
            </TabIcon>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Профиль',
          tabBarIcon: ({ color }) => (
            <TabIcon color={color}>
              <UserRound size={24} color={color as string} strokeWidth={2} />
            </TabIcon>
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Настройки',
          tabBarIcon: ({ color }) => (
            <TabIcon color={color}>
              <Settings size={24} color={color as string} strokeWidth={2} />
              {data.profile.premium && <View style={[styles.premiumDot, { backgroundColor: '#FFD43B' }]} />}
            </TabIcon>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  iconWrap: { alignItems: 'center', justifyContent: 'center' },
  premiumDot: {
    position: 'absolute',
    top: -2,
    right: -6,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
