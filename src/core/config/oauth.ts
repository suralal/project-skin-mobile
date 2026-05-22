/**
 * Google OAuth client IDs from Google Cloud Console (OAuth 2.0 Client IDs).
 * - Web client: used for ID token flow with `expo-auth-session`.
 * - iOS / Android: native clients for installed apps.
 *
 * @see https://docs.expo.dev/guides/google-authentication/
 */
export function getGoogleWebClientId() {
  return process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID?.trim() || '';
}

export function getGoogleIosClientId() {
  return process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID?.trim() || '';
}

export function getGoogleAndroidClientId() {
  return process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID?.trim() || '';
}

export function isGoogleAuthConfigured(): boolean {
  return Boolean(getGoogleWebClientId());
}
