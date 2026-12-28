"use client";

import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState, type FormEvent } from "react";
import { FieldError } from "@/components/auth/field-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { OTP_LENGTH, otpSchema } from "@/lib/auth-schemas";
import { createClient } from "@/lib/supabase/client";

export const RESEND_COOLDOWN_SECONDS = 60;

type Props = { email: string; onChangeEmail: () => void };

export function OtpForm({ email, onChangeEmail }: Props) {
  const t = useTranslations("auth");
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string>();
  const [info, setInfo] = useState<string>();
  const [pending, setPending] = useState(false);
  const [resending, setResending] = useState(false);
  const [cooldown, setCooldown] = useState(RESEND_COOLDOWN_SECONDS);

  useEffect(() => {
    if (cooldown <= 0) return;
    const id = setTimeout(() => setCooldown((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [cooldown]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setInfo(undefined);
    if (!otpSchema.safeParse(code).success) {
      setError(t("validation.otpInvalid"));
      return;
    }
    setError(undefined);
    setPending(true);
    try {
      const { error: err } = await createClient().auth.verifyOtp({
        email,
        token: code,
        type: "signup",
      });
      if (err) {
        setError(
          err.code === "otp_expired"
            ? t("errors.otpExpired")
            : err.status === 429
              ? t("errors.rateLimited")
              : t("errors.otpWrong"),
        );
      } else {
        router.push("/chats");
      }
    } catch {
      setError(t("errors.notConfigured"));
    } finally {
      setPending(false);
    }
  }

  async function resend() {
    setError(undefined);
    setInfo(undefined);
    setResending(true);
    try {
      const { error: err } = await createClient().auth.resend({
        type: "signup",
        email,
      });
      if (err) {
        setError(
          err.code === "over_email_send_rate_limit"
            ? t("errors.rateLimited")
            : t("errors.generic"),
        );
      } else {
        setCode("");
        setInfo(t("otp.resent"));
        setCooldown(RESEND_COOLDOWN_SECONDS);
      }
    } catch {
      setError(t("errors.notConfigured"));
    } finally {
      setResending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4">
      <div className="grid gap-1">
        <h1 className="text-2xl font-semibold">{t("otp.title")}</h1>
        <p className="text-sm text-muted-foreground">
          {t("otp.description", { email })}
        </p>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="otp">{t("otp.label")}</Label>
        <Input
          id="otp"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={OTP_LENGTH}
          value={code}
          disabled={pending}
          onChange={(e) =>
            setCode(e.target.value.replace(/\D/g, "").slice(0, OTP_LENGTH))
          }
          aria-invalid={error ? true : undefined}
          aria-describedby="otp-error"
          className="text-center font-mono text-lg tracking-[0.5em]"
        />
        <FieldError id="otp-error" message={error} />
        <p role="status" aria-live="polite" className="min-h-4 text-sm">
          {info}
        </p>
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? <Loader2 className="animate-spin" aria-hidden /> : null}
        {pending ? t("otp.submitting") : t("otp.submit")}
      </Button>
      <Button
        type="button"
        variant="outline"
        disabled={cooldown > 0 || resending || pending}
        onClick={resend}
      >
        {cooldown > 0
          ? t("otp.resendIn", { seconds: cooldown })
          : t("otp.resend")}
      </Button>
      <Button
        type="button"
        variant="link"
        disabled={pending}
        onClick={onChangeEmail}
      >
        {t("otp.changeEmail")}
      </Button>
    </form>
  );
}
