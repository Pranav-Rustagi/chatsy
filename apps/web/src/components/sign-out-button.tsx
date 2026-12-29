"use client";

import { LogOut } from "lucide-react";
import { useTranslations } from "next-intl";
import { signOut } from "@/app/settings/actions";
import { Button } from "@/components/ui/button";

export function SignOutButton() {
  const t = useTranslations("settings");
  return (
    <form action={signOut}>
      <Button type="submit" variant="outline">
        <LogOut aria-hidden />
        {t("signOut")}
      </Button>
    </form>
  );
}
