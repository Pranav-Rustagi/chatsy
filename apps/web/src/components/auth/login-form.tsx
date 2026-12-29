"use client";

import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState, type FormEvent } from "react";
import { FieldError } from "@/components/auth/field-error";
import { GoogleButton } from "@/components/auth/google-button";
import { PasswordField } from "@/components/auth/password-field";
import { useValidationMessage } from "@/components/auth/use-validation-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { firstErrors, loginSchema } from "@/lib/auth-schemas";
import { postAuthRoute } from "@/lib/post-auth-route";
import { createClient } from "@/lib/supabase/client";

type Field = "email" | "password";

export function LoginForm({
  oauthFailed,
  next,
}: {
  oauthFailed?: boolean;
  next?: string | null;
}) {
  const t = useTranslations("auth");
  const router = useRouter();
  const message = useValidationMessage();
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [formError, setFormError] = useState<string | undefined>(
    oauthFailed ? t("errors.oauthFailed") : undefined,
  );
  const [pending, setPending] = useState(false);

  const set = (field: Field) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setValues((v) => ({ ...v, [field]: e.target.value }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError(undefined);
    const parsed = loginSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(firstErrors<Field>(parsed.error, message));
      return;
    }
    setErrors({});
    setPending(true);
    try {
      const { data, error } = await createClient().auth.signInWithPassword(
        parsed.data,
      );
      if (error) {
        setFormError(
          error.status === 429 || error.code?.includes("rate_limit")
            ? t("errors.rateLimited")
            : t("errors.loginFailed"),
        );
        setPending(false);
      } else {
        router.push(postAuthRoute(data.user, next));
      }
    } catch {
      setFormError(t("errors.notConfigured"));
      setPending(false);
    }
  }

  return (
    <form method="post" onSubmit={onSubmit} noValidate className="grid gap-3">
      <div className="mb-2 grid gap-1">
        <h1 className="text-2xl font-semibold">{t("login.title")}</h1>
        <p className="text-sm text-muted-foreground">
          {t("login.description")}
        </p>
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="email">{t("fields.email")}</Label>
        <Input
          id="email"
          name="email"
          spellCheck={false}
          type="email"
          autoComplete="username"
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
        autoComplete="current-password"
        value={values.password}
        onChange={set("password")}
        disabled={pending}
        error={errors.password}
      />
      <div className="-mt-1 text-right text-sm">
        <Link
          href="/forgot-password"
          className="font-medium text-foreground underline"
        >
          {t("login.forgot")}
        </Link>
      </div>
      <FieldError id="form-error" message={formError} />
      <Button type="submit" disabled={pending}>
        {pending ? <Loader2 className="animate-spin" aria-hidden /> : null}
        {pending ? t("login.submitting") : t("login.submit")}
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        {t("login.or")}
      </p>
      <GoogleButton disabled={pending} onError={setFormError} />
      <p className="text-center text-sm text-muted-foreground">
        {t("login.noAccount")}{" "}
        <Link href="/signup" className="font-medium text-foreground underline">
          {t("login.signUp")}
        </Link>
      </p>
    </form>
  );
}
