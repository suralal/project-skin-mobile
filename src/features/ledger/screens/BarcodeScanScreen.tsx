import { router, type Href } from 'expo-router';
import { useCallback, useRef } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { type BarcodeScanningResult, CameraView, useCameraPermissions } from 'expo-camera';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, spacing } from '@/core/theme/tokens';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';

const DEBOUNCE_MS = 2200;

export function BarcodeScanScreen() {
  const insets = useSafeAreaInsets();
  const [permission, requestPermission] = useCameraPermissions();
  const lastData = useRef<string | null>(null);
  const lastAt = useRef(0);

  const onBarcodeScanned = useCallback(
    (result: BarcodeScanningResult) => {
      const { data } = result;
      const now = Date.now();
      if (data === lastData.current && now - lastAt.current < DEBOUNCE_MS) return;
      lastData.current = data;
      lastAt.current = now;
      const href =
        `/(app)/ledger/add-manual?barcode=${encodeURIComponent(data)}` as Href;
      router.replace(href);
    },
    [],
  );

  if (Platform.OS === 'web') {
    return (
      <Screen scroll>
        <Text variant="h2">Barcode scan</Text>
        <Text variant="body" color={colors.textSecondary} style={styles.lead}>
          Camera barcode scanning runs on iOS and Android. Use a device or simulator with camera support.
        </Text>
        <Button label="Back" variant="secondary" onPress={() => router.back()} />
      </Screen>
    );
  }

  if (!permission) {
    return (
      <Screen scroll>
        <Text variant="body">Checking camera permission…</Text>
      </Screen>
    );
  }

  if (!permission.granted) {
    return (
      <Screen scroll>
        <Text variant="h2">Camera access</Text>
        <Text variant="body" color={colors.textSecondary} style={styles.lead}>
          OmniSkin needs the camera to read product barcodes for your routine ledger.
        </Text>
        <Button label="Allow camera" onPress={() => void requestPermission()} />
        <Button label="Cancel" variant="ghost" onPress={() => router.back()} />
      </Screen>
    );
  }

  return (
    <View style={styles.fill}>
      <CameraView
        style={StyleSheet.absoluteFill}
        facing="back"
        barcodeScannerSettings={{
          barcodeTypes: ['ean13', 'ean8', 'upc_a', 'upc_e', 'code128', 'code39', 'qr'],
        }}
        onBarcodeScanned={onBarcodeScanned}
      />
      <View style={[styles.overlay, { paddingBottom: Math.max(spacing.base, insets.bottom) }]}>
        <Text variant="caption" color={colors.onAccent} style={styles.hint}>
          Point at a product barcode. You will confirm details on the next screen.
        </Text>
        <Button label="Close scanner" variant="secondary" onPress={() => router.back()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: '#000' },
  overlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: spacing.base,
    gap: spacing.sm,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  hint: { textAlign: 'center' },
  lead: { marginVertical: spacing.base },
});
