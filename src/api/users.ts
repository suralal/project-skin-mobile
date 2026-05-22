import { apiClient } from '@/core/api/client';
import type { SkinProfile } from '@/store/userStore';

export type MeResponse = {
  id: string;
  email: string;
};

export type ProfileResponse = SkinProfile & {
  id: string;
};

export async function getMe(): Promise<MeResponse> {
  const { data } = await apiClient.get<MeResponse>('/users/me');
  return data;
}

export async function getProfile(): Promise<ProfileResponse> {
  const { data } = await apiClient.get<ProfileResponse>('/users/me/profile');
  return data;
}

export async function updateProfile(body: Partial<SkinProfile>): Promise<ProfileResponse> {
  const { data } = await apiClient.put<ProfileResponse>('/users/me/profile', body);
  return data;
}
