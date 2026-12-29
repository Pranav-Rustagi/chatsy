import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";

export function PaneHeader({ children }: { children?: ReactNode }) {
  const t = useTranslations("common");

  return (
    <header className="flex h-16 shrink-0 items-center gap-2 border-b border-border px-3 md:px-5">
      <Link
        href="/chats"
        aria-label={t("backToChats")}
        className="inline-flex size-11 items-center justify-center rounded-control outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring md:hidden"
      >
        <ArrowLeft className="size-5" />
      </Link>
      {children}
    </header>
  );
}
