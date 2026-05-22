import { Stack } from 'expo-router';

export default function LedgerStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerBackButtonDisplayMode: 'minimal',
      }}>
      <Stack.Screen name="index" options={{ title: 'My routine' }} />
      <Stack.Screen name="scan" options={{ title: 'Scan barcode', headerShown: false }} />
      <Stack.Screen name="add-manual" options={{ title: 'Add product' }} />
      <Stack.Screen name="product/[id]" options={{ title: 'Product' }} />
    </Stack>
  );
}
