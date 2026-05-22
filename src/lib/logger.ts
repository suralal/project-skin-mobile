/**
 * Central logging — swap implementation for Sentry/Datadog/etc. without touching features.
 */
export const logger = {
  debug: (...args: unknown[]) => {
    if (__DEV__) console.log('[skin]', ...args);
  },
  info: (...args: unknown[]) => {
    if (__DEV__) console.info('[skin]', ...args);
  },
  warn: (...args: unknown[]) => {
    console.warn('[skin]', ...args);
  },
  error: (...args: unknown[]) => {
    console.error('[skin]', ...args);
  },
};
