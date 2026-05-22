import { useLocalSearchParams } from 'expo-router';

import { ProductDetailScreen } from '@/features/ledger';

export default function LedgerProductRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ProductDetailScreen productId={String(id)} />;
}
