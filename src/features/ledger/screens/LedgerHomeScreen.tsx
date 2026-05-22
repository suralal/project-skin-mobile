import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';

import { routes } from '@/core/navigation/routes';
import { colors, spacing } from '@/core/theme/tokens';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { TextField } from '@/components/ui/TextField';
import { useLedgerStore } from '@/store/ledgerStore';

import type { LedgerProduct } from '../types';

export function LedgerHomeScreen() {
  const products = useLedgerStore((s) => s.products);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        (p.barcode && p.barcode.includes(q)) ||
        (p.category && p.category.toLowerCase().includes(q)),
    );
  }, [products, query]);

  const renderItem = ({ item }: { item: LedgerProduct }) => (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push(routes.app.ledgerProduct(item.id))}
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}>
      <Text variant="body" style={styles.rowTitle}>
        {item.name}
      </Text>
      <Text variant="caption" color={colors.textSecondary}>
        {[item.brand, item.category].filter(Boolean).join(' · ') || 'No category'}
      </Text>
      {item.barcode ? (
        <Text variant="caption" color={colors.textSecondary} style={styles.mono}>
          {item.barcode}
        </Text>
      ) : null}
    </Pressable>
  );

  return (
    <Screen scroll={false} contentStyle={styles.screen}>
      <Text variant="h1">My routine</Text>
      <Text variant="body" color={colors.textSecondary} style={styles.lead}>
        Track products you use. Barcode scan fills the code; you add name and brand until catalog lookup ships.
      </Text>

      <View style={styles.actions}>
        <Button label="Scan barcode" variant="primary" onPress={() => router.push(routes.app.ledgerScan)} />
        <Button label="Add manually" variant="secondary" onPress={() => router.push(routes.app.ledgerAddManual)} />
      </View>

      <TextField label="Search your products" value={query} onChangeText={setQuery} placeholder="Name, brand, barcode…" />

      {filtered.length === 0 ? (
        <View style={styles.empty}>
          <Text variant="body" color={colors.textSecondary}>
            {products.length === 0
              ? 'Nothing saved yet. Scan a barcode or add a product manually.'
              : 'No matches for that search.'}
          </Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          keyboardShouldPersistTaps="handled"
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: spacing.base },
  lead: { marginTop: spacing.sm, marginBottom: spacing.base },
  actions: { gap: spacing.sm, marginBottom: spacing.base },
  list: { paddingBottom: spacing['2xl'] },
  row: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.base,
    backgroundColor: colors.surface,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm,
  },
  rowPressed: { opacity: 0.9 },
  rowTitle: { fontWeight: '600' },
  mono: { marginTop: 2, fontFamily: 'monospace' },
  empty: { flex: 1, justifyContent: 'center', paddingVertical: spacing['2xl'] },
});
