import { apiClient } from '@/core/api/client';

export type TwinChatTurnDto = {
  role: 'user' | 'assistant';
  content: string;
};

/**
 * EP-11 — POST RAG twin reply. Backend contract: `{ reply: string }`.
 * Returns `null` when the route is missing or the request fails (caller uses offline fallback).
 */
export async function postTwinChat(messages: TwinChatTurnDto[]): Promise<string | null> {
  try {
    const { data } = await apiClient.post<{ reply?: string }>('/twin/chat', { messages });
    const reply = data?.reply;
    return typeof reply === 'string' && reply.trim() ? reply.trim() : null;
  } catch {
    return null;
  }
}
