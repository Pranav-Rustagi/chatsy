"use client";

import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState, type FormEvent } from "react";
import { FieldError } from "@/components/auth/field-error";
import { useValidationMessage } from "@/components/auth/use-validation-message";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { firstErrors, forgotPasswordSchema } from "@/lib/auth-schemas";
import { createClient } from "@/lib/supabase/client";

export function ForgotPasswordForm() {
  const t = useTranslations("auth");
  const router = useRouter();
  const message = useValidationMessage();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string>();
  const [formError, setFormError] = useState<string>();
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError(undefined);
    const parsed = forgotPasswordSchema.safeParse({ email });
    if (!parsed.success) {
      setError(firstErrors<"email">(parsed.error, message).email);
      return;
    }
    setError(undefined);
    setPending(true);
    try {
      const { error: err } = await createClient().auth.resetPasswordForEmail(
        parsed.data.email,
      );
      if (err && (err.status === 429 || err.code?.includes("rate_limit"))) {
        setFormError(t("errors.rateLimited"));
        setPending(false);
        return;
      }
      router.push(
        `/reset-password?email=${encodeURIComponent(parsed.data.email)}`,
      );
    } catch {
      setFormError(t("errors.notConfigured"));
      setPending(false);
    }
  }

  return (
    <form method="post" onSubmit={onSubmit} noValidate className="grid gap-3">
      <div className="mb-2 grid gap-1">
        <h1 className="text-2xl font-semibold">{t("forgot.title")}</h1>
        <p className="text-sm text-muted-foreground">
          {t("forgot.description")}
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
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={pending}
          aria-invalid={error ? true : undefined}
          aria-describedby="email-error"
        />
        <FieldError id="email-error" message={error} />
      </div>
      <FieldError id="form-error" message={formError} />
      <Button type="submit" disabled={pending}>
        {pending ? <Loader2 className="animate-spin" aria-hidden /> : null}
        {pending ? t("forgot.submitting") : t("forgot.submit")}
      </Button>
      <p className="text-center text-sm">
        <Link href="/login" className="font-medium text-foreground underline">
          {t("forgot.back")}
        </Link>
      </p>
    </form>
  );
}
