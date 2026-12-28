import { z } from "zod";

export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 72;
export const OTP_LENGTH = 6;

const emailRule = z
  .string()
  .trim()
  .min(1, "emailRequired")
  .pipe(z.email("emailInvalid"));

const newPasswordRule = z
  .string()
  .min(1, "passwordRequired")
  .min(PASSWORD_MIN, "passwordTooShort")
  .max(PASSWORD_MAX, "passwordTooLong")
  .regex(/[A-Za-z]/, "passwordNeedsLetter")
  .regex(/[0-9]/, "passwordNeedsNumber");

export const otpSchema = z
  .string()
  .regex(new RegExp(`^\\d{${OTP_LENGTH}}$`), "otpInvalid");

const passwordsMatch = {
  check: (v: { password: string; confirmPassword: string }) =>
    v.password === v.confirmPassword,
  options: { path: ["confirmPassword"], message: "confirmMismatch" },
};

export const signUpSchema = z
  .object({
    email: emailRule,
    password: newPasswordRule,
    confirmPassword: z.string().min(1, "confirmRequired"),
  })
  .refine(passwordsMatch.check, passwordsMatch.options);

export const loginSchema = z.object({
  email: emailRule,
  password: z.string().min(1, "passwordRequired"),
});

export const forgotPasswordSchema = z.object({ email: emailRule });

export const resetPasswordSchema = z
  .object({
    email: emailRule,
    code: otpSchema,
    password: newPasswordRule,
    confirmPassword: z.string().min(1, "confirmRequired"),
  })
  .refine(passwordsMatch.check, passwordsMatch.options);

export function firstErrors<F extends string>(
  error: z.ZodError,
  message: (key: string) => string,
) {
  const out: Partial<Record<F, string>> = {};
  for (const issue of error.issues) {
    const field = issue.path[0] as F;
    out[field] ??= message(issue.message);
  }
  return out;
}

export function passwordStrength(password: string): 0 | 1 | 2 {
  if (password.length < PASSWORD_MIN) return 0;
  const variety = [/[a-z]/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter((r) =>
    r.test(password),
  ).length;
  return password.length >= 12 && variety >= 3 ? 2 : variety >= 2 ? 1 : 0;
}
