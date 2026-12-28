"use client";

import { useSelectedLayoutSegment } from "next/navigation";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type AppShellProps = {
  rail: ReactNode;
  mobileNav?: ReactNode;
  sidebar: ReactNode;
  sidebarLabel: string;
  paneLabel?: string;
  singlePane?: boolean;
  children: ReactNode;
};

export function AppShell({
  rail,
  mobileNav,
  sidebar,
  sidebarLabel,
  paneLabel,
  singlePane,
  children,
}: AppShellProps) {
  const t = useTranslations("nav");
  const segment = useSelectedLayoutSegment();
  const paneOpen = singlePane || segment !== null;

  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-background text-foreground md:flex-row">
      <nav
        aria-label={t("primary")}
        className="hidden w-16 shrink-0 flex-col overflow-y-auto border-r border-border bg-card md:flex"
      >
        {rail}
      </nav>
      <main className="group/shell flex min-h-0 min-w-0 flex-1">
        <section
          aria-label={sidebarLabel}
          className={cn(
            "min-w-0 flex-1 flex-col overflow-y-auto border-r border-border bg-card group-has-[[data-pane-state]]/shell:max-md:hidden md:flex md:w-[400px] md:flex-none",
            paneOpen ? "hidden" : "flex",
          )}
        >
          {sidebar}
        </section>
        <section
          aria-label={paneLabel}
          className={cn(
            "min-w-0 flex-1 flex-col overflow-y-auto bg-background md:flex",
            paneOpen ? "flex" : "hidden has-[[data-pane-state]]:flex",
          )}
        >
          {children}
        </section>
      </main>
      {mobileNav && segment === null && (
        <nav
          aria-label={t("primary")}
          className="shrink-0 border-t border-border bg-card md:hidden"
        >
          {mobileNav}
        </nav>
      )}
    </div>
  );
}
