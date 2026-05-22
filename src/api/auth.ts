import { apiClient } from '@/core/api/client';
import type { AuthUser } from '@/store/authStore';

export type AuthResponse = {
  access_token: string;
  refresh_token: string;
  user: AuthUser;
};

export async function loginRequest(email: string, password: string): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>('/auth/login', { email, password });
  return data;
}

export async function registerRequest(email: string, password: string): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>('/auth/register', { email, password });
  return data;
}

/** Backend verifies `id_token` with Google and returns OmniSkin session tokens. */
export async function loginWithGoogleIdToken(idToken: string): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>('/auth/google', { id_token: idToken });
  return data;
}

/** Backend verifies Apple `identity_token` and returns OmniSkin session tokens. */
export async function loginWithAppleIdentityToken(
  identityToken: string,
  meta?: { email?: string | null; givenName?: string | null; familyName?: string | null },
): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>('/auth/apple', {
    identity_token: identityToken,
    email: meta?.email ?? null,
    given_name: meta?.givenName ?? null,
    family_name: meta?.familyName ?? null,
  });
  return data;
}

/**
 * Local demo session — skips the API. Set `isDemoMode` in the store so 401s do not clear the session.
 * Use only with `EXPO_PUBLIC_DEMO_AUTH=1` or in __DEV__.
 */
export function getDemoAuthResponse(): AuthResponse {
  return {
    access_token: 'demo-access-token',
    refresh_token: 'demo-refresh-token',
    user: { id: 'user_demo_omniskin', email: 'demo@omniskin.app' },
  };
}

export async function loginDemoAccount(): Promise<AuthResponse> {
  await new Promise((r) => setTimeout(r, 200));
  return getDemoAuthResponse();
}

export async function logoutRequest(): Promise<void> {
  await apiClient.post('/auth/logout', {});
}
