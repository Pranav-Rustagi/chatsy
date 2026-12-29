"use client";

import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState, type FormEvent } from "react";
import { AuthHeading } from "@/components/auth/auth-heading";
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
      await createClient().auth.resetPasswordForEmail(parsed.data.email);
      router.push(
        `/reset-password?email=${encodeURIComponent(parsed.data.email)}`,
      );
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
        title={t("forgot.title")}
        description={t("forgot.description")}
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
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={pending}
          aria-invalid={error ? true : undefined}
          aria-describedby="email-error"
        />
        <FieldError id="email-error" message={error} />
      </div>
      <FieldError
        id="form-error"
        message={formError}
        className="not-empty:mt-0 empty:absolute"
      />
      <Button type="submit" size="lg" className="mt-1" disabled={pending}>
        {pending ? <Loader2 className="animate-spin" aria-hidden /> : null}
        {pending ? t("forgot.submitting") : t("forgot.submit")}
      </Button>
      <p className="flex justify-center text-sm">
        <Link href="/login" className="link inline-flex min-h-11 items-center">
          {t("forgot.back")}
        </Link>
      </p>
    </form>
  );
}
