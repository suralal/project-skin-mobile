import { useNavigation } from '@react-navigation/native';
import { router } from 'expo-router';
import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';

import { routes } from '@/core/navigation/routes';
import { colors, spacing } from '@/core/theme/tokens';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { TextField } from '@/components/ui/TextField';
import { useLedgerStore } from '@/store/ledgerStore';

type Props = { productId: string };

export function ProductDetailScreen({ productId }: Props) {
  const navigation = useNavigation();
  const products = useLedgerStore((s) => s.products);
  const updateProduct = useLedgerStore((s) => s.updateProduct);
  const removeProduct = useLedgerStore((s) => s.removeProduct);

  const product = useMemo(() => products.find((p) => p.id === productId) ?? null, [products, productId]);

  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [barcode, setBarcode] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    if (!product) return;
    setName(product.name);
    setBrand(product.brand);
    setBarcode(product.barcode ?? '');
    setCategory(product.category ?? '');
  }, [product?.id, product?.updatedAt]);

  useLayoutEffect(() => {
    navigation.setOptions({ title: product?.name ?? 'Product' });
  }, [navigation, product?.name]);

  if (!product) {
    return (
      <Screen scroll>
        <Text variant="body">This product is no longer in your routine.</Text>
        <Button label="Back to list" variant="secondary" onPress={() => router.replace(routes.app.ledger)} />
      </Screen>
    );
  }

  const save = () => {
    if (!name.trim() || !brand.trim()) {
      Alert.alert('Missing fields', 'Name and brand are required.');
      return;
    }
    updateProduct(productId, {
      name,
      brand,
      barcode: barcode.trim() || null,
      category: category.trim() || null,
    });
    Alert.alert('Saved', 'Product updated.', [{ text: 'OK' }]);
  };

  const remove = () => {
    Alert.alert('Remove product', 'Remove this from your routine?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => {
          removeProduct(productId);
          router.replace(routes.app.ledger);
        },
      },
    ]);
  };

  return (
    <Screen scroll>
      <Text variant="caption" color={colors.textSecondary}>
        Added {new Date(product.createdAt).toLocaleDateString()}
      </Text>

      <TextField label="Product name" value={name} onChangeText={setName} />
      <TextField label="Brand" value={brand} onChangeText={setBrand} />
      <TextField label="Barcode" value={barcode} onChangeText={setBarcode} placeholder="Optional" />
      <TextField label="Category" value={category} onChangeText={setCategory} placeholder="Optional" />

      <View style={styles.row}>
        <Button label="Save changes" onPress={save} />
        <Button label="Remove" variant="secondary" onPress={remove} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { gap: spacing.sm, marginTop: spacing.base },
});
