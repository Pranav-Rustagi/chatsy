"use client";

import { CircleCheck, Loader2 } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useRef, useState, type FormEvent } from "react";
import { FieldError } from "@/components/auth/field-error";
import { PasswordField } from "@/components/auth/password-field";
import { useCooldown } from "@/components/auth/use-cooldown";
import { useValidationMessage } from "@/components/auth/use-validation-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  OTP_LENGTH,
  PASSWORD_MIN,
  firstErrors,
  resetPasswordSchema,
} from "@/lib/auth-schemas";
import { createClient } from "@/lib/supabase/client";

type Field = "email" | "code" | "password" | "confirmPassword";

export function ResetPasswordForm({ email: initialEmail }: { email?: string }) {
  const t = useTranslations("auth");
  const message = useValidationMessage();
  const [values, setValues] = useState({
    email: initialEmail ?? "",
    code: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [formError, setFormError] = useState<string>();
  const [info, setInfo] = useState<string>();
  const [pending, setPending] = useState(false);
  const [resending, setResending] = useState(false);
  const [done, setDone] = useState(false);
  const [cooldown, restartCooldown] = useCooldown();
  const verifiedFor = useRef<string | undefined>(undefined);

  const set = (field: Field) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setValues((v) => ({ ...v, [field]: e.target.value }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError(undefined);
    setInfo(undefined);
    const parsed = resetPasswordSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(firstErrors<Field>(parsed.error, message));
      return;
    }
    setErrors({});
    setPending(true);
    try {
      const auth = createClient().auth;
      const key = `${parsed.data.email}\n${parsed.data.code}`;
      if (verifiedFor.current !== key) {
        const { error: verifyError } = await auth.verifyOtp({
          email: parsed.data.email,
          token: parsed.data.code,
          type: "recovery",
        });
        if (verifyError) {
          setFormError(
            verifyError.status === 429
              ? t("errors.rateLimited")
              : t("errors.resetFailed"),
          );
          return;
        }
        verifiedFor.current = key;
      }
      const { data } = await auth.getUser();
      if (data.user?.email?.toLowerCase() !== parsed.data.email.toLowerCase()) {
        verifiedFor.current = undefined;
        setFormError(t("errors.resetFailed"));
        return;
      }
      const { error: updateError } = await auth.updateUser({
        password: parsed.data.password,
      });
      if (updateError) {
        setFormError(t("errors.resetFailed"));
        return;
      }
      await auth.signOut();
      setDone(true);
    } catch {
      setFormError(t("errors.notConfigured"));
    } finally {
      setPending(false);
    }
  }

  async function resend() {
    setFormError(undefined);
    setInfo(undefined);
    const parsed = resetPasswordSchema.shape.email.safeParse(values.email);
    if (!parsed.success) {
      setErrors({ email: message(parsed.error.issues[0].message) });
      return;
    }
    setErrors({});
    setResending(true);
    try {
      await createClient().auth.resetPasswordForEmail(parsed.data);
      setInfo(t("reset.resent"));
      restartCooldown();
    } catch {
      setFormError(t("errors.notConfigured"));
    } finally {
      setResending(false);
    }
  }

  if (done) {
    return (
      <div className="grid gap-3 text-center">
        <CircleCheck className="mx-auto size-10 text-link" aria-hidden />
        <h1 className="text-2xl font-semibold" tabIndex={-1} ref={focus}>
          {t("reset.successTitle")}
        </h1>
        <p className="text-sm text-muted-foreground">
          {t("reset.successDescription")}
        </p>
        <Button asChild>
          <Link href="/login">{t("reset.signIn")}</Link>
        </Button>
      </div>
    );
  }

  return (
    <form method="post" onSubmit={onSubmit} noValidate className="grid gap-3">
      <div className="mb-2 grid gap-1">
        <h1 className="text-2xl font-semibold">{t("reset.title")}</h1>
        <p className="text-sm text-muted-foreground">
          {t("reset.description")}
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
      <div className="grid gap-1.5">
        <Label htmlFor="code">{t("reset.code")}</Label>
        <Input
          id="code"
          name="code"
          spellCheck={false}
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={OTP_LENGTH}
          value={values.code}
          disabled={pending}
          onChange={(e) =>
            setValues((v) => ({
              ...v,
              code: e.target.value.replace(/\D/g, "").slice(0, OTP_LENGTH),
            }))
          }
          aria-invalid={errors.code ? true : undefined}
          aria-describedby="code-error"
          className="pl-[0.5em] text-center font-mono text-lg tracking-[0.5em]"
        />
        <FieldError id="code-error" message={errors.code} />
      </div>
      <PasswordField
        id="password"
        label={t("reset.newPassword")}
        autoComplete="new-password"
        value={values.password}
        onChange={set("password")}
        disabled={pending}
        error={errors.password}
        hint={t("passwordHint", { min: PASSWORD_MIN })}
      />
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
      <p role="status" aria-live="polite" className="text-sm">
        {info}
      </p>
      <Button type="submit" disabled={pending}>
        {pending ? <Loader2 className="animate-spin" aria-hidden /> : null}
        {pending ? t("reset.submitting") : t("reset.submit")}
      </Button>
      <Button
        type="button"
        variant="outline"
        disabled={cooldown > 0 || resending || pending}
        onClick={resend}
      >
        {cooldown > 0
          ? t("reset.resendIn", { seconds: cooldown })
          : t("reset.resend")}
      </Button>
      <p className="text-center text-sm">
        <Link href="/login" className="font-medium text-foreground underline">
          {t("forgot.back")}
        </Link>
      </p>
    </form>
  );
}

function focus(node: HTMLElement | null) {
  node?.focus();
}
