import { ApiError } from '@/core/api/types';

/**
 * Map server quality-gate / validation errors to EP-03 retake coaching (US-03-03).
 * Extend when backend exposes explicit `error.code` values.
 */
export function iqgUserMessage(error: unknown): string {
  if (!(error instanceof ApiError)) {
    return 'Something went wrong. Try again or pick a different photo.';
  }

  const c = error.code.toUpperCase();
  const msg = error.message.toLowerCase();

  if (c.includes('BLUR') || msg.includes('blur')) {
    return 'This photo looks too blurry. Hold steady, tap to focus, and add a bit more light.';
  }
  if (c.includes('FACE') || msg.includes('face') || msg.includes('no face')) {
    return 'We need a clear view of one face, centered. Remove sunglasses and fill the frame.';
  }
  if (c.includes('SIZE') || msg.includes('size') || msg.includes('large')) {
    return 'Image is too large. Try a slightly smaller crop or lower camera quality.';
  }
  if (c.includes('MIME') || msg.includes('format')) {
    return 'Unsupported image format. Use the in-app camera when possible.';
  }

  return error.message || 'Quality check did not pass. Try another photo in good, even lighting.';
}
