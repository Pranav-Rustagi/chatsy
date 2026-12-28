import { Suspense } from "react";
import { AppShell } from "@/components/app-shell";
import { NavItems } from "@/components/nav-items";
import { EmptyState, ShellFallback } from "@/components/state-view";
import { Inbox } from "lucide-react";
import { getTranslations } from "next-intl/server";

export default async function RequestsLayout({
  children,
}: LayoutProps<"/requests">) {
  const t = await getTranslations("requests");

  return (
    <Suspense fallback={<ShellFallback />}>
      <AppShell
        rail={<NavItems />}
        mobileNav={<NavItems bottom />}
        sidebarLabel={t("title")}
        sidebar={
          <>
            <header className="flex h-14 shrink-0 items-center border-b border-border px-4">
              <h1 className="text-lg font-semibold">{t("title")}</h1>
            </header>
            <EmptyState
              icon={Inbox}
              title={t("emptyTitle")}
              description={t("emptyDescription")}
            />
          </>
        }
      >
        {children}
      </AppShell>
    </Suspense>
  );
}
