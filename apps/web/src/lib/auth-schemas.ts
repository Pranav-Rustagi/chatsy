import { z } from "zod";

export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 72;
export const OTP_LENGTH = 6;

export const signUpSchema = z
  .object({
    email: z
      .string()
      .trim()
      .min(1, "emailRequired")
      .pipe(z.email("emailInvalid")),
    password: z
      .string()
      .min(1, "passwordRequired")
      .min(PASSWORD_MIN, "passwordTooShort")
      .max(PASSWORD_MAX, "passwordTooLong")
      .regex(/[A-Za-z]/, "passwordNeedsLetter")
      .regex(/[0-9]/, "passwordNeedsNumber"),
    confirmPassword: z.string().min(1, "confirmRequired"),
  })
  .refine((v) => v.password === v.confirmPassword, {
    path: ["confirmPassword"],
    message: "confirmMismatch",
  });

export const otpSchema = z
  .string()
  .regex(new RegExp(`^\\d{${OTP_LENGTH}}$`), "otpInvalid");

export function passwordStrength(password: string): 0 | 1 | 2 {
  if (password.length < PASSWORD_MIN) return 0;
  const variety = [/[a-z]/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter((r) =>
    r.test(password),
  ).length;
  return password.length >= 12 && variety >= 3 ? 2 : variety >= 2 ? 1 : 0;
}
