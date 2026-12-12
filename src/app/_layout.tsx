import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { colors } from '@/constants/theme';
import { ShelterProvider } from '@/state/shelter-store';

export default function RootLayout() {
  return (
    <ShelterProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerTintColor: colors.primary,
          headerTitleStyle: { color: colors.text },
          contentStyle: { backgroundColor: colors.background },
        }}>
        <Stack.Screen name="index" options={{ title: 'Shelter shifts' }} />
        <Stack.Screen name="shift/[id]" options={{ title: 'Shift' }} />
        <Stack.Screen name="my-shifts" options={{ title: 'My shifts & swaps' }} />
      </Stack>
    </ShelterProvider>
  );
}
