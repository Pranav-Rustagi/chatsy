import { getTranslations } from "next-intl/server";
import { Suspense, type ReactNode } from "react";
import { AppShell } from "@/components/app-shell";
import { NavItems } from "@/components/nav-items";
import { ShellFallback } from "@/components/state-view";

async function SettingsShell({ children }: { children: ReactNode }) {
  const t = await getTranslations("settings");

  return (
    <AppShell
      rail={<NavItems />}
      mobileNav={<NavItems bottom />}
      sidebarLabel={t("title")}
      singlePane
      sidebar={
        <header className="flex h-16 shrink-0 items-center border-b border-border px-5">
          <h1 className="text-xl font-semibold">{t("title")}</h1>
        </header>
      }
    >
      {children}
    </AppShell>
  );
}

export default function SettingsLayout({ children }: LayoutProps<"/settings">) {
  return (
    <Suspense fallback={<ShellFallback />}>
      <SettingsShell>{children}</SettingsShell>
    </Suspense>
  );
}
