/** When true, show “Try without server” demo sign-in (no real API). */
export function isDemoAuthAllowed(): boolean {
  return __DEV__ || process.env.EXPO_PUBLIC_DEMO_AUTH === '1';
}
