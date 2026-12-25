"use client";

import { MessageCircle, Settings, Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const items = [
  { label: "Chats", href: "/chats", icon: MessageCircle },
  { label: "Viora", icon: Sparkles },
  { label: "Settings", href: "/settings", icon: Settings },
];

export function NavItems({ bottom = false }: { bottom?: boolean }) {
  const pathname = usePathname();

  return (
    <ul
      className={cn(
        "flex gap-1 p-2",
        bottom ? "flex-row justify-around" : "flex-col items-center",
      )}
    >
      {items.map(({ label, href, icon: Icon }) => {
        const active =
          href !== undefined &&
          (pathname === href || pathname.startsWith(`${href}/`));
        const base =
          "inline-flex size-12 items-center justify-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring";
        const icon = <Icon className="size-6" aria-hidden />;

        return (
          <li key={label}>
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
                  </Link>
                </TooltipTrigger>
              ) : (
                <TooltipTrigger asChild>
                  <span
                    role="link"
                    aria-disabled="true"
                    aria-label={`${label}, coming soon`}
                    className={cn(base, "cursor-not-allowed opacity-50")}
                  >
                    {icon}
                  </span>
                </TooltipTrigger>
              )}
              <TooltipContent side={bottom ? "top" : "right"}>
                {href ? label : `${label} (Coming soon)`}
              </TooltipContent>
            </Tooltip>
          </li>
        );
      })}
    </ul>
  );
}
