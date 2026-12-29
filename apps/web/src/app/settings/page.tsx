import { Settings } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SignOutButton } from "@/components/sign-out-button";
import { EmptyState } from "@/components/state-view";

export default async function SettingsPage() {
  const t = await getTranslations("settings");

  return (
    <>
      <header className="flex h-16 shrink-0 items-center border-b border-border px-5 md:hidden">
        <h1 className="text-xl font-semibold">{t("title")}</h1>
      </header>
      <EmptyState
        icon={Settings}
        title={t("emptyTitle")}
        description={t("emptyDescription")}
      >
        <SignOutButton />
      </EmptyState>
    </>
  );
}
