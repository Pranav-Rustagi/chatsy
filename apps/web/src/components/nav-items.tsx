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
        "flex gap-1",
        bottom ? "flex-row px-1 py-1.5" : "flex-col items-center gap-3",
      )}
    >
      {items.map(({ key, icon: Icon, ...rest }) => {
        const href = "href" in rest ? rest.href : undefined;
        const label = t(key);
        const active =
          href !== undefined &&
          (pathname === href || pathname.startsWith(`${href}/`));
        const base = cn(
          "group flex flex-col items-center gap-1 rounded-control text-[11.5px] leading-none font-medium outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
          bottom ? "min-h-14 w-full min-w-0 justify-center px-1" : "w-[68px]",
        );
        const icon = (active: boolean) => (
          <span
            className={cn(
              "flex items-center justify-center rounded-control transition-colors",
              bottom ? "h-8 w-14" : "size-11",
              active
                ? "bg-primary text-primary-foreground"
                : "group-hover:bg-accent",
            )}
          >
            <Icon
              className="size-[21px]"
              strokeWidth={active ? 2.2 : 1.75}
              aria-hidden
            />
          </span>
        );
        const caption = (text: string) => (
          <span className="max-w-full truncate" aria-hidden>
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
                      active ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {icon(active)}
                    {caption(label)}
                  </Link>
                </TooltipTrigger>
              ) : (
                <TooltipTrigger asChild>
                  <span
                    role="link"
                    aria-disabled="true"
                    aria-label={t("comingSoonLabel", { name: label })}
                    className={cn(
                      base,
                      "cursor-not-allowed text-muted-foreground opacity-60",
                    )}
                  >
                    {icon(false)}
                    {caption(
                      bottom ? t("comingSoonCaption", { name: label }) : label,
                    )}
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
