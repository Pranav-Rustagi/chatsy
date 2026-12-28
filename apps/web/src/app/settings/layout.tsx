import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { AppShell } from "@/components/app-shell";
import { NavItems } from "@/components/nav-items";
import { ShellFallback } from "@/components/state-view";

export default async function SettingsLayout({
  children,
}: LayoutProps<"/settings">) {
  const t = await getTranslations("settings");

  return (
    <Suspense fallback={<ShellFallback />}>
      <AppShell
        rail={<NavItems />}
        mobileNav={<NavItems bottom />}
        sidebarLabel={t("title")}
        singlePane
        sidebar={
          <header className="flex h-14 shrink-0 items-center border-b border-border px-4">
            <h1 className="text-lg font-semibold">{t("title")}</h1>
          </header>
        }
      >
        {children}
      </AppShell>
    </Suspense>
  );
}
