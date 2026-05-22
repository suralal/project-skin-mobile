import { useLocalSearchParams } from 'expo-router';

import { ReportDetailScreen } from '@/features/analysis';
import { useScanPreviewStore } from '@/store/scanPreviewStore';

export default function ReportDetailRoute() {
  const { sessionId } = useLocalSearchParams<{ sessionId: string }>();
  const previewUri = useScanPreviewStore((s) => s.uri);

  return <ReportDetailScreen sessionId={String(sessionId)} previewUri={previewUri} />;
}
