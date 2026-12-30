"use client";

import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState, type FormEvent } from "react";
import { AuthHeading } from "@/components/auth/auth-heading";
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
    <form
      method="post"
      onSubmit={onSubmit}
      noValidate
      className="stagger grid gap-5"
    >
      <AuthHeading
        title={t("login.title")}
        description={t("login.description")}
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
      <div className="-mt-2 flex justify-end text-sm">
        <Link
          href="/forgot-password"
          className="link -my-3 inline-flex min-h-11 items-center"
        >
          {t("login.forgot")}
        </Link>
      </div>
      <FieldError
        id="form-error"
        message={formError}
        className="not-empty:mt-0 empty:absolute"
      />
      <Button type="submit" size="lg" className="mt-1" disabled={pending}>
        {pending ? <Loader2 className="animate-spin" aria-hidden /> : null}
        {pending ? t("login.submitting") : t("login.submit")}
      </Button>
      <p className="-my-1 flex flex-wrap items-center justify-center gap-x-1.5 text-sm text-muted-foreground">
        {t("login.noAccount")}
        <Link href="/signup" className="link inline-flex min-h-11 items-center">
          {t("login.signUp")}
        </Link>
      </p>
      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span aria-hidden className="h-px flex-1 bg-border" />
        {t("login.or")}
        <span aria-hidden className="h-px flex-1 bg-border" />
      </div>
      <GoogleButton disabled={pending} onError={setFormError} />
    </form>
  );
}
