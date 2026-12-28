import { Settings } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { EmptyState } from "@/components/state-view";

export default async function SettingsPage() {
  const t = await getTranslations("settings");

  return (
    <>
      <header className="flex h-14 shrink-0 items-center border-b border-border px-4 md:hidden">
        <h1 className="text-lg font-semibold">{t("title")}</h1>
      </header>
      <EmptyState
        icon={Settings}
        title={t("emptyTitle")}
        description={t("emptyDescription")}
      />
    </>
  );
}
