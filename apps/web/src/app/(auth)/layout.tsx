import Image from "next/image";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { BrandPanel } from "@/components/auth/brand-panel";

export default function AuthLayout({ children }: { children: ReactNode }) {
  const t = useTranslations("app");

  return (
    <main className="flex min-h-dvh flex-1 flex-col bg-card text-foreground lg:grid lg:grid-cols-2">
      <div className="flex flex-1 flex-col">
        <header className="flex h-16 shrink-0 items-center border-b border-border px-5 sm:px-10 lg:h-24 lg:border-b-0 lg:px-16">
          <div className="mx-auto flex w-full max-w-[25rem] items-center gap-3 lg:mx-0 lg:max-w-none">
            <Image
              src="/icons/icon.svg"
              alt=""
              width={36}
              height={36}
              unoptimized
              priority
              className="size-9"
            />
            <span className="text-lg font-bold tracking-tight">
              {t("name")}
            </span>
          </div>
        </header>
        <div className="flex flex-1 justify-center px-5 pt-8 pb-14 sm:px-10 lg:items-center lg:pt-0 lg:pb-24">
          <div className="w-full max-w-[25rem] [overflow-wrap:anywhere]">
            {children}
          </div>
        </div>
      </div>
      <BrandPanel />
    </main>
  );
}
