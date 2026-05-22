import Constants from 'expo-constants';

/**
 * API base URL without trailing slash.
 * Set EXPO_PUBLIC_API_URL for staging/production.
 * In dev, derive host from Expo so physical devices reach your machine.
 *
 * When Metro uses a tunnel host (ngrok / exp.direct), that hostname does not reach your
 * local API on :8000 — set EXPO_PUBLIC_API_URL to your computer's LAN IP instead.
 */
function isTunnelLikeHost(host: string): boolean {
  const h = host.toLowerCase();
  return (
    h.includes('ngrok') ||
    h.includes('exp.direct') ||
    h.endsWith('.expo.dev') ||
    h.includes('tunnel')
  );
}

export function getApiBaseUrl(): string {
  const explicit = process.env.EXPO_PUBLIC_API_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/$/, '');
  }

  if (__DEV__) {
    const hostUri = Constants.expoConfig?.hostUri;
    if (hostUri) {
      const host = hostUri.split(':')[0]?.trim();
      if (host && !isTunnelLikeHost(host)) {
        return `http://${host}:8000/api/v1`;
      }
    }
  }

  return 'http://localhost:8000/api/v1';
}
