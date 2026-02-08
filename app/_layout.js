import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#faf8f5' },
          headerTintColor: '#2c2418',
          headerTitleStyle: { fontWeight: '700', fontSize: 18 },
          contentStyle: { backgroundColor: '#faf8f5' },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'CardioRisk' }} />
        <Stack.Screen name="results" options={{ title: 'Your Results' }} />
      </Stack>
    </>
  );
}
