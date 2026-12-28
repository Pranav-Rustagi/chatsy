"use client";

import { useSelectedLayoutSegment } from "next/navigation";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { ThemeToggle } from "@/components/theme-toggle";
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
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-canvas text-foreground md:flex-row md:gap-3 md:p-3 md:pl-0">
      <nav
        aria-label={t("primary")}
        className="hidden w-20 shrink-0 flex-col items-center gap-4 overflow-y-auto py-1 md:flex"
      >
        <BrandLogo />
        <div className="flex-1">{rail}</div>
        <ThemeToggle className="size-11 rounded-2xl text-muted-foreground hover:bg-hover" />
      </nav>
      <main className="group/shell flex min-h-0 min-w-0 flex-1 md:gap-3">
        <section
          aria-label={sidebarLabel}
          className={cn(
            "min-w-0 flex-1 flex-col overflow-y-auto bg-card group-has-[[data-pane-state]]/shell:max-md:hidden md:flex md:w-[360px] md:flex-none md:rounded-[28px] md:shadow-[0_1px_2px_rgb(0_0_0/.04)] lg:w-[400px]",
            paneOpen ? "hidden" : "flex",
          )}
        >
          {sidebar}
        </section>
        <section
          aria-label={paneLabel}
          className={cn(
            "min-w-0 flex-1 flex-col overflow-y-auto bg-card md:flex md:rounded-[28px] md:shadow-[0_1px_2px_rgb(0_0_0/.04)]",
            paneOpen ? "flex" : "hidden has-[[data-pane-state]]:flex",
          )}
        >
          {children}
        </section>
      </main>
      {mobileNav && segment === null && (
        <nav
          aria-label={t("primary")}
          className="shrink-0 border-t border-border bg-card px-2 pb-[env(safe-area-inset-bottom)] md:hidden"
        >
          {mobileNav}
        </nav>
      )}
    </div>
  );
}
