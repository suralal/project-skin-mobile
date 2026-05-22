import { Stack } from 'expo-router';

export default function DermatologyStackLayout() {
  return (
    <Stack screenOptions={{ headerBackTitle: 'Settings' }}>
      <Stack.Screen name="index" options={{ title: 'Dermatology care' }} />
    </Stack>
  );
}
