import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { createAnalysisSession, uploadImageBase64 } from '@/api/analysis';
import { ApiError } from '@/core/api/types';
import { routes } from '@/core/navigation/routes';
import { queryClient } from '@/core/query/queryClient';
import { queryKeys } from '@/core/query/queryKeys';
import { colors, spacing } from '@/core/theme/tokens';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/ui/Screen';
import { Text } from '@/components/ui/Text';
import { CapturedPreview } from '@/features/scan/components/CapturedPreview';
import { ScanGuidePanel } from '@/features/scan/components/ScanGuidePanel';
import { iqgUserMessage } from '@/features/scan/utils/iqgUserMessage';
import { useScanPreviewStore } from '@/store/scanPreviewStore';

type Step = 'guide' | 'review' | 'uploading';

export function UploadScreen() {
  const setPreviewUri = useScanPreviewStore((s) => s.setUri);
  const [step, setStep] = useState<Step>('guide');
  const [busy, setBusy] = useState(false);
  const [assetUri, setAssetUri] = useState<string | null>(null);
  const [assetBase64, setAssetBase64] = useState<string | null>(null);
  const [mime, setMime] = useState('image/jpeg');
  const [message, setMessage] = useState<string | null>(null);

  const openCamera = useCallback(async () => {
    setMessage(null);
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) {
      setMessage('Camera permission is required for a scan.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      base64: true,
      quality: 0.85,
      allowsEditing: true,
      aspect: [3, 4],
    });

    if (result.canceled || !result.assets[0].base64) {
      return;
    }

    const asset = result.assets[0];
    setAssetUri(asset.uri ?? null);
    setAssetBase64(asset.base64 ?? null);
    setMime(asset.mimeType ?? 'image/jpeg');
    setStep('review');
  }, []);

  const retake = () => {
    setAssetUri(null);
    setAssetBase64(null);
    setMessage(null);
    setStep('guide');
  };

  const confirmUpload = async () => {
    if (!assetBase64) return;
    setBusy(true);
    setStep('uploading');
    setMessage(null);
    try {
      const dataUrl = `data:${mime};base64,${assetBase64}`;
      const { image_id } = await uploadImageBase64(dataUrl);
      const session = await createAnalysisSession(image_id);
      setPreviewUri(assetUri);
      await queryClient.invalidateQueries({ queryKey: queryKeys.analysis.historyDashboard });
      router.replace(routes.app.report(session.id));
    } catch (e) {
      setStep('review');
      setMessage(iqgUserMessage(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen scroll>
      <Text variant="h1">New scan</Text>
      <Text variant="body" color={colors.textSecondary} style={styles.lead}>
        EP-03 guided capture → upload → synchronous analysis. Quality-gate errors show retake coaching.
      </Text>

      {step === 'guide' ? (
        <>
          <ScanGuidePanel />
          <Button label="Open camera" onPress={openCamera} />
        </>
      ) : null}

      {step === 'review' && assetUri ? (
        <CapturedPreview uri={assetUri} onRetake={retake} onConfirm={() => void confirmUpload()} busy={busy} />
      ) : null}

      {step === 'uploading' ? (
        <View style={styles.uploading}>
          <Text variant="body">Uploading and running analysis…</Text>
        </View>
      ) : null}

      {message ? (
        <Text variant="caption" color={colors.danger} style={styles.msg}>
          {message}
        </Text>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  lead: { marginTop: spacing.sm, marginBottom: spacing.base },
  uploading: { paddingVertical: spacing.xl },
  msg: { marginTop: spacing.base },
});
