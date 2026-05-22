import { isAxiosError } from 'axios';

import { ApiError } from '@/core/api/types';

export function mapAuthError(e: unknown): string {
  if (e instanceof ApiError) {
    return e.message;
  }
  if (isAxiosError(e)) {
    const msg = e.message ?? '';
    if (
      e.code === 'ECONNABORTED' ||
      e.code === 'ETIMEDOUT' ||
      /timeout/i.test(msg)
    ) {
      return 'Request timed out. Use Expo on the same Wi‑Fi as this computer, run npm run start:lan (avoid Tunnel), start your API on port 8000, or set EXPO_PUBLIC_API_URL to your machine’s LAN URL (e.g. http://192.168.1.10:8000/api/v1).';
    }
    if (e.code === 'ERR_NETWORK' || e.message === 'Network Error') {
      return 'Cannot reach the API. Start your backend or set EXPO_PUBLIC_API_URL to a reachable host.';
    }
    const data = e.response?.data as { error?: { message?: string } } | undefined;
    if (data?.error?.message) {
      return data.error.message;
    }
    if (e.response?.status) {
      return `Request failed (${e.response.status}).`;
    }
    return e.message || 'Network error';
  }
  if (e instanceof Error) {
    return e.message;
  }
  return 'Something went wrong';
}
