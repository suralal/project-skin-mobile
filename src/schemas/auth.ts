import { z } from 'zod';

function isValidEmail(value: string): boolean {
  return z.string().email().safeParse(value.trim()).success;
}

function isValidPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export const loginSchema = z.object({
  identifier: z
    .string()
    .min(1, 'Required')
    .refine((v) => isValidEmail(v) || isValidPhone(v), {
      message: 'Enter a valid email or phone number',
    }),
  password: z.string().min(1, 'Password is required'),
});

export type LoginForm = z.infer<typeof loginSchema>;

/** Normalize login identifier for the API (email lowercased; phone → digits only). */
export function normalizeLoginIdentifier(raw: string): string {
  const t = raw.trim();
  if (isValidEmail(t)) return t.toLowerCase();
  return t.replace(/\D/g, '');
}

export const signupSchema = z.object({
  fullName: z.string().min(2, 'Enter your full name'),
  email: z.string().email('Enter a valid email'),
  phone: z
    .string()
    .min(1, 'Enter a valid phone number')
    .refine((v) => /^[\d\s\-+().]*$/.test(v), 'Invalid characters')
    .refine((v) => {
      const n = v.replace(/\D/g, '').length;
      return n >= 10 && n <= 15;
    }, 'Enter a valid phone number'),
  password: z.string().min(10, 'At least 10 characters'),
});

export type SignupForm = z.infer<typeof signupSchema>;

/** @deprecated Use `signupSchema` — kept for route imports. */
export const registerSchema = signupSchema;
export type RegisterForm = SignupForm;
