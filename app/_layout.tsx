import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFrameworkReady } from '@/hooks/useFrameworkReady';
import { StoreProvider } from '@/lib/StoreContext';
import { BackgroundMusic } from '@/components/BackgroundMusic';

export default function RootLayout() {
  useFrameworkReady();

  return (
    <StoreProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="+not-found" />
      </Stack>
      <StatusBar style="light" />
      <BackgroundMusic />
    </StoreProvider>
  );
}
