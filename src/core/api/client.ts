import axios, {
  AxiosError,
  AxiosInstance,
  InternalAxiosRequestConfig,
} from 'axios';

import { getApiBaseUrl } from '@/core/config/env';
import { ApiError, ApiErrorEnvelope } from '@/core/api/types';
import { useAuthStore } from '@/store/authStore';

/** Single-flight refresh lock — never parallel refresh storms. */
let refreshPromise: Promise<string | null> | null = null;

async function refreshAccessToken(): Promise<string | null> {
  if (useAuthStore.getState().isDemoMode) {
    return null;
  }
  if (!refreshPromise) {
    refreshPromise = (async () => {
      const refresh = useAuthStore.getState().refreshToken;
      if (!refresh) {
        return null;
      }
      try {
        const res = await axios.post<{ access_token: string; refresh_token: string }>(
          `${getApiBaseUrl()}/auth/refresh`,
          { refresh_token: refresh },
          { headers: { 'Content-Type': 'application/json' } }
        );
        const { access_token, refresh_token } = res.data;
        await useAuthStore.getState().setTokens(access_token, refresh_token);
        return access_token;
      } catch {
        await useAuthStore.getState().clearSession();
        return null;
      } finally {
        refreshPromise = null;
      }
    })();
  }
  return refreshPromise;
}

function parseApiError(error: AxiosError): ApiError {
  const status = error.response?.status ?? 0;
  const data = error.response?.data as ApiErrorEnvelope | undefined;
  if (data?.error?.message) {
    return new ApiError(status, data.error.code, data.error.message, data.error.detail);
  }
  return new ApiError(status, 'UNKNOWN', error.message, null);
}

export function createApiClient(): AxiosInstance {
  const client = axios.create({
    baseURL: getApiBaseUrl(),
    timeout: 30_000,
    headers: { 'Content-Type': 'application/json' },
  });

  client.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    const token = useAuthStore.getState().accessToken;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  client.interceptors.response.use(
    (res) => res,
    async (error: AxiosError) => {
      const original = error.config as InternalAxiosRequestConfig & { _retry?: boolean };
      const status = error.response?.status;

      const url = original?.url ?? '';
      if (
        url.includes('/auth/refresh') ||
        url.includes('/auth/login') ||
        url.includes('/auth/register') ||
        url.includes('/auth/google') ||
        url.includes('/auth/apple')
      ) {
        return Promise.reject(error.response ? parseApiError(error) : error);
      }

      if (status === 401 && original && !original._retry) {
        original._retry = true;
        if (useAuthStore.getState().isDemoMode) {
          return Promise.reject(error.response ? parseApiError(error) : error);
        }
        const newAccess = await refreshAccessToken();
        if (newAccess) {
          original.headers.Authorization = `Bearer ${newAccess}`;
          return client.request(original);
        }
      }

      return Promise.reject(error.response ? parseApiError(error) : error);
    }
  );

  return client;
}

/** Shared singleton — import this from features, not `axios` directly. */
export const apiClient = createApiClient();
