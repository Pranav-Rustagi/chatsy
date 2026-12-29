"use client";

import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react";
import { useTheme } from "next-themes";
import { Toaster as Sonner, type ToasterProps } from "sonner";

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: (
          <CircleCheckIcon className="size-5 fill-popover-foreground stroke-popover" />
        ),
        info: (
          <InfoIcon className="size-5 fill-popover-foreground stroke-popover" />
        ),
        warning: (
          <TriangleAlertIcon className="size-5 fill-popover-foreground stroke-popover" />
        ),
        error: (
          <OctagonXIcon className="size-5 fill-popover-foreground stroke-popover" />
        ),
        loading: <Loader2Icon className="size-4 animate-spin" />,
      }}
      style={
        {
          "--normal-bg": "var(--pane)",
          "--normal-text": "var(--ink)",
          "--normal-border": "var(--divider)",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      {...props}
    />
  );
};

export { Toaster };
