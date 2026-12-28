"use client";

import { MessageCircle, Settings, Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const items = [
  { key: "chats", href: "/chats", icon: MessageCircle },
  { key: "viora", icon: Sparkles },
  { key: "settings", href: "/settings", icon: Settings },
] as const;

export function NavItems({ bottom = false }: { bottom?: boolean }) {
  const pathname = usePathname();
  const t = useTranslations("nav");

  return (
    <ul
      className={cn(
        "flex gap-1 p-2",
        bottom ? "flex-row" : "flex-col items-center",
      )}
    >
      {items.map(({ key, icon: Icon, ...rest }) => {
        const href = "href" in rest ? rest.href : undefined;
        const label = t(key);
        const active =
          href !== undefined &&
          (pathname === href || pathname.startsWith(`${href}/`));
        const base = cn(
          "inline-flex items-center justify-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring",
          bottom
            ? "min-h-14 w-full min-w-0 flex-col gap-0.5 px-1 py-1"
            : "size-12",
        );
        const icon = <Icon className="size-6" aria-hidden />;
        const caption = (text: string) =>
          bottom && (
            <span
              className="max-w-full truncate text-[11px] leading-none"
              aria-hidden
            >
              {text}
            </span>
          );

        return (
          <li key={key} className={cn(bottom && "min-w-0 flex-1")}>
            <Tooltip>
              {href ? (
                <TooltipTrigger asChild>
                  <Link
                    href={href}
                    aria-label={label}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      base,
                      active
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground hover:bg-accent",
                    )}
                  >
                    {icon}
                    {caption(label)}
                  </Link>
                </TooltipTrigger>
              ) : (
                <TooltipTrigger asChild>
                  <span
                    role="link"
                    aria-disabled="true"
                    aria-label={t("comingSoonLabel", { name: label })}
                    className={cn(base, "cursor-not-allowed opacity-50")}
                  >
                    {icon}
                    {caption(t("comingSoonCaption", { name: label }))}
                  </span>
                </TooltipTrigger>
              )}
              <TooltipContent side={bottom ? "top" : "right"}>
                {href ? label : t("comingSoonTooltip", { name: label })}
              </TooltipContent>
            </Tooltip>
          </li>
        );
      })}
    </ul>
  );
}
