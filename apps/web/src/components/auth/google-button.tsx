"use client";

import { Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";

export function GoogleButton({
  onError,
  disabled,
}: {
  onError: (message: string) => void;
  disabled?: boolean;
}) {
  const t = useTranslations("auth");
  const [pending, setPending] = useState(false);

  async function start() {
    setPending(true);
    try {
      const { error } = await createClient().auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: `${window.location.origin}/auth/callback` },
      });
      if (error) throw error;
    } catch {
      onError(t("errors.oauthFailed"));
      setPending(false);
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      disabled={disabled || pending}
      onClick={start}
    >
      {pending ? <Loader2 className="animate-spin" aria-hidden /> : null}
      {pending ? t("login.googleStarting") : t("login.google")}
    </Button>
  );
}
