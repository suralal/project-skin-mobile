export type TwinChatRole = 'user' | 'assistant';

export type TwinChatMessage = {
  id: string;
  role: TwinChatRole;
  content: string;
  /** True when `/twin/chat` failed and a local template was used. */
  usedFallback?: boolean;
};
