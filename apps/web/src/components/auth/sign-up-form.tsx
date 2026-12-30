"use client";

import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState, type FormEvent } from "react";
import { AuthHeading } from "@/components/auth/auth-heading";
import { FieldError } from "@/components/auth/field-error";
import { PasswordField } from "@/components/auth/password-field";
import { useValidationMessage } from "@/components/auth/use-validation-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  PASSWORD_MIN,
  firstErrors,
  passwordStrength,
  signUpSchema,
} from "@/lib/auth-schemas";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

type Field = "email" | "password" | "confirmPassword";
type Errors = Partial<Record<Field, string>>;

export function SignUpForm({ onSent }: { onSent: (email: string) => void }) {
  const t = useTranslations("auth");
  const [values, setValues] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string>();
  const [pending, setPending] = useState(false);

  const message = useValidationMessage();

  const set = (field: Field) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setValues((v) => ({ ...v, [field]: e.target.value }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError(undefined);
    const parsed = signUpSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(firstErrors<Field>(parsed.error, message));
      return;
    }
    setErrors({});
    setPending(true);
    try {
      const { error } = await createClient().auth.signUp({
        email: parsed.data.email,
        password: parsed.data.password,
      });
      if (error && error.code !== "user_already_exists") {
        setFormError(
          error.code === "over_email_send_rate_limit"
            ? t("errors.rateLimited")
            : t("errors.generic"),
        );
      } else {
        onSent(parsed.data.email);
      }
    } catch {
      setFormError(t("errors.notConfigured"));
    } finally {
      setPending(false);
    }
  }

  const strength = passwordStrength(values.password);
  const strengthKey = (["weak", "fair", "strong"] as const)[strength];

  return (
    <form
      method="post"
      onSubmit={onSubmit}
      noValidate
      className="stagger grid gap-5"
    >
      <AuthHeading
        title={t("signUp.title")}
        description={t("signUp.description")}
      />
      <div>
        <Label htmlFor="email" className="mb-2">
          {t("fields.email")}
        </Label>
        <Input
          id="email"
          name="email"
          spellCheck={false}
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={set("email")}
          disabled={pending}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby="email-error"
        />
        <FieldError id="email-error" message={errors.email} />
      </div>
      <PasswordField
        id="password"
        label={t("fields.password")}
        autoComplete="new-password"
        value={values.password}
        onChange={set("password")}
        disabled={pending}
        error={errors.password}
        hint={t("passwordHint", { min: PASSWORD_MIN })}
      />
      {values.password ? (
        <p
          className={cn(
            "-mt-3.5 text-xs",
            strength === 0 && "text-destructive",
            strength === 2 && "text-primary",
          )}
          aria-live="polite"
        >
          {t("strength.label")}: {t(`strength.${strengthKey}`)}
        </p>
      ) : null}
      <PasswordField
        id="confirmPassword"
        label={t("fields.confirmPassword")}
        autoComplete="new-password"
        value={values.confirmPassword}
        onChange={set("confirmPassword")}
        disabled={pending}
        error={errors.confirmPassword}
      />
      <FieldError
        id="form-error"
        message={formError}
        className="not-empty:mt-0 empty:absolute"
      />
      <Button type="submit" size="lg" className="mt-1" disabled={pending}>
        {pending ? <Loader2 className="animate-spin" aria-hidden /> : null}
        {pending ? t("signUp.submitting") : t("signUp.submit")}
      </Button>
      <p className="flex flex-wrap items-center justify-center gap-x-1.5 text-sm text-muted-foreground">
        {t("signUp.haveAccount")}
        <Link href="/login" className="link inline-flex min-h-11 items-center">
          {t("signUp.signIn")}
        </Link>
      </p>
    </form>
  );
}
