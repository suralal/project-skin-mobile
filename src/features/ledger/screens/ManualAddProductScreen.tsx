import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { routes } from '@/core/navigation/routes';
import { colors, spacing } from '@/core/theme/tokens';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { TextField } from '@/components/ui/TextField';
import { useLedgerStore } from '@/store/ledgerStore';

export function ManualAddProductScreen() {
  const params = useLocalSearchParams<{ barcode?: string | string[] }>();
  const barcodeParam = useMemo(() => {
    const b = params.barcode;
    if (typeof b === 'string') return b;
    if (Array.isArray(b) && b[0]) return b[0];
    return '';
  }, [params.barcode]);

  const addProduct = useLedgerStore((s) => s.addProduct);
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [barcode, setBarcode] = useState(barcodeParam);
  const [category, setCategory] = useState('');
  const [error, setError] = useState<string | null>(null);

  const save = () => {
    if (!name.trim() || !brand.trim()) {
      setError('Name and brand are required.');
      return;
    }
    setError(null);
    const id = addProduct({
      name,
      brand,
      barcode: barcode.trim() || null,
      category: category.trim() || null,
    });
    router.replace(routes.app.ledgerProduct(id));
  };

  return (
    <Screen scroll>
      <Text variant="h1">Add product</Text>
      <Text variant="body" color={colors.textSecondary} style={styles.lead}>
        {barcodeParam
          ? 'Barcode captured. Catalog lookup is not wired yet — enter how you label this product.'
          : 'Add something you use on your skin or hair. You can attach a barcode later from the scanner.'}
      </Text>

      <TextField label="Product name" value={name} onChangeText={setName} placeholder="e.g. Daily moisturizer" />
      <TextField label="Brand" value={brand} onChangeText={setBrand} placeholder="e.g. OmniSkin Labs" />
      <TextField label="Barcode (optional)" value={barcode} onChangeText={setBarcode} placeholder="Digits from packaging" />
      <TextField label="Category (optional)" value={category} onChangeText={setCategory} placeholder="e.g. SPF, cleanser" />

      {error ? (
        <Text variant="caption" color={colors.danger} style={styles.err}>
          {error}
        </Text>
      ) : null}

      <View style={styles.row}>
        <Button label="Save" onPress={save} />
        <Button label="Cancel" variant="ghost" onPress={() => router.back()} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  lead: { marginTop: spacing.sm, marginBottom: spacing.base },
  row: { gap: spacing.sm, marginTop: spacing.base },
  err: { marginBottom: spacing.sm },
});
