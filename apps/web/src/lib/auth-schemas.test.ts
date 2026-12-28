import { describe, expect, it } from "vitest";
import { otpSchema, passwordStrength, signUpSchema } from "./auth-schemas";

const valid = {
  email: "a@b.co",
  password: "abcdefg1",
  confirmPassword: "abcdefg1",
};

function firstError(input: object) {
  const r = signUpSchema.safeParse(input);
  return r.success ? null : r.error.issues[0].message;
}

describe("signUpSchema", () => {
  it("accepts valid input", () => {
    expect(signUpSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects bad email, short, letterless and mismatched passwords", () => {
    expect(firstError({ ...valid, email: "x" })).toBe("emailInvalid");
    expect(
      firstError({ ...valid, password: "ab1", confirmPassword: "ab1" }),
    ).toBe("passwordTooShort");
    expect(
      firstError({
        ...valid,
        password: "12345678",
        confirmPassword: "12345678",
      }),
    ).toBe("passwordNeedsLetter");
    expect(firstError({ ...valid, confirmPassword: "nope" })).toBe(
      "confirmMismatch",
    );
  });
});

describe("otpSchema", () => {
  it("accepts six digits only", () => {
    expect(otpSchema.safeParse("123456").success).toBe(true);
    expect(otpSchema.safeParse("12345").success).toBe(false);
    expect(otpSchema.safeParse("12345a").success).toBe(false);
  });
});

describe("passwordStrength", () => {
  it("scores weak, fair and strong", () => {
    expect(passwordStrength("abc")).toBe(0);
    expect(passwordStrength("abcdefg1")).toBe(1);
    expect(passwordStrength("Abcdefghij1!")).toBe(2);
  });
});
