import { Suspense, type ReactNode } from "react";
import { AppShell } from "@/components/app-shell";
import { NavItems } from "@/components/nav-items";
import { EmptyState, ShellFallback } from "@/components/state-view";
import { MessageCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";

async function ChatsShell({ children }: { children: ReactNode }) {
  const t = await getTranslations("chats");

  return (
    <AppShell
      rail={<NavItems />}
      mobileNav={<NavItems bottom />}
      sidebarLabel={t("sidebarLabel")}
      paneLabel={t("paneLabel")}
      sidebar={
        <>
          <header className="flex h-14 shrink-0 items-center border-b border-border px-4">
            <h1 className="text-lg font-semibold">{t("title")}</h1>
          </header>
          <EmptyState
            icon={MessageCircle}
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

export default function ChatsLayout({ children }: LayoutProps<"/chats">) {
  return (
    <Suspense fallback={<ShellFallback />}>
      <ChatsShell>{children}</ChatsShell>
    </Suspense>
  );
}
