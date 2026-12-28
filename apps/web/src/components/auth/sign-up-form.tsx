"use client";

import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState, type FormEvent } from "react";
import { FieldError } from "@/components/auth/field-error";
import { PasswordField } from "@/components/auth/password-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  PASSWORD_MAX,
  PASSWORD_MIN,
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

  const message = (key: string) =>
    t(`validation.${key}` as "validation.emailInvalid", {
      min: PASSWORD_MIN,
      max: PASSWORD_MAX,
    });

  const set = (field: Field) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setValues((v) => ({ ...v, [field]: e.target.value }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError(undefined);
    const parsed = signUpSchema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as Field;
        next[field] ??= message(issue.message);
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setPending(true);
    try {
      const { data, error } = await createClient().auth.signUp({
        email: parsed.data.email,
        password: parsed.data.password,
      });
      if (error) {
        setFormError(
          error.code === "user_already_exists"
            ? t("errors.emailTaken")
            : error.code === "over_email_send_rate_limit"
              ? t("errors.rateLimited")
              : t("errors.generic"),
        );
      } else if (data.user?.identities?.length === 0) {
        setFormError(t("errors.emailTaken"));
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
    <form onSubmit={onSubmit} noValidate className="grid gap-4">
      <div className="grid gap-1">
        <h1 className="text-2xl font-semibold">{t("signUp.title")}</h1>
        <p className="text-sm text-muted-foreground">
          {t("signUp.description")}
        </p>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="email">{t("fields.email")}</Label>
        <Input
          id="email"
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
            "-mt-2 text-xs",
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
      <FieldError id="form-error" message={formError} />
      <Button type="submit" disabled={pending}>
        {pending ? <Loader2 className="animate-spin" aria-hidden /> : null}
        {pending ? t("signUp.submitting") : t("signUp.submit")}
      </Button>
      <p className="text-center text-sm text-muted-foreground">
        {t("signUp.haveAccount")}{" "}
        <Link href="/login" className="font-medium text-foreground underline">
          {t("signUp.signIn")}
        </Link>
      </p>
    </form>
  );
}
