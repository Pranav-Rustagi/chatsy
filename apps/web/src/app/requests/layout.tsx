import { Suspense, type ReactNode } from "react";
import { AppShell } from "@/components/app-shell";
import { NavItems } from "@/components/nav-items";
import { EmptyState, ShellFallback } from "@/components/state-view";
import { Inbox } from "lucide-react";
import { getTranslations } from "next-intl/server";

async function RequestsShell({ children }: { children: ReactNode }) {
  const t = await getTranslations("requests");

  return (
    <AppShell
      rail={<NavItems />}
      mobileNav={<NavItems bottom />}
      sidebarLabel={t("title")}
      sidebar={
        <>
          <header className="flex h-16 shrink-0 items-center border-b border-border px-5">
            <h1 className="text-xl font-semibold">{t("title")}</h1>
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
  );
}

export default function RequestsLayout({ children }: LayoutProps<"/requests">) {
  return (
    <Suspense fallback={<ShellFallback />}>
      <RequestsShell>{children}</RequestsShell>
    </Suspense>
  );
}
