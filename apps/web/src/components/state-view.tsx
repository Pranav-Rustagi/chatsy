import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import {
  StateIllustration,
  type StateKind,
} from "@/components/state-illustration";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type EmptyStateProps = {
  illustration?: StateKind;
  title: string;
  description?: string;
  className?: string;
  children?: ReactNode;
};

export function EmptyState({
  illustration,
  title,
  description,
  className,
  children,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center",
        className,
      )}
    >
      {illustration && (
        <StateIllustration
          kind={illustration}
          className="mb-2 size-44 shrink-0 animate-enter-scale"
        />
      )}
      <h2 className="text-base font-semibold">{title}</h2>
      {description && (
        <p className="max-w-xs text-sm text-muted-foreground">{description}</p>
      )}
      {children}
    </div>
  );
}

export function ErrorState({
  title,
  description,
  onRetry,
  className,
}: {
  title?: string;
  description?: string;
  onRetry: () => void;
  className?: string;
}) {
  const t = useTranslations();
  return (
    <div role="alert" data-pane-state className="flex flex-1 flex-col">
      <EmptyState
        illustration="error"
        title={title ?? t("errors.generic")}
        description={description ?? t("errors.genericDescription")}
        className={className}
      >
        <Button variant="outline" onClick={onRetry}>
          {t("common.tryAgain")}
        </Button>
      </EmptyState>
    </div>
  );
}

function SkeletonRows({ rows = 6 }: { rows?: number }) {
  return Array.from({ length: rows }, (_, i) => (
    <div key={i} aria-hidden className="flex items-center gap-3 p-2">
      <Skeleton className="size-10 shrink-0 rounded-full" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-3 w-3/4" />
      </div>
    </div>
  ));
}

export function ListSkeleton({ label }: { label?: string }) {
  const t = useTranslations("common");
  return (
    <div role="status" aria-live="polite" className="flex flex-col gap-1 p-3">
      <span className="sr-only">{label ?? t("loading")}</span>
      <SkeletonRows />
    </div>
  );
}

export function PaneSkeleton({ label }: { label?: string }) {
  const t = useTranslations("common");
  return (
    <div
      role="status"
      aria-live="polite"
      data-pane-state
      className="flex flex-1 flex-col"
    >
      <span className="sr-only">{label ?? t("loading")}</span>
      <div
        aria-hidden
        className="flex h-16 shrink-0 items-center gap-3 border-b border-border px-5"
      >
        <Skeleton className="size-9 rounded-full" />
        <Skeleton className="h-4 w-32" />
      </div>
      <div aria-hidden className="flex flex-1 flex-col gap-3 p-5">
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="ml-auto h-10 w-1/2" />
        <Skeleton className="h-10 w-3/5" />
      </div>
    </div>
  );
}

export function ShellFallback() {
  const t = useTranslations("app");
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex h-dvh w-full bg-canvas md:gap-3 md:p-3"
    >
      <span className="sr-only">{t("loading", { name: t("name") })}</span>
      <div aria-hidden className="hidden w-[68px] shrink-0 md:block" />
      <div
        aria-hidden
        className="flex min-w-0 flex-1 flex-col bg-card md:w-[320px] md:flex-none md:rounded-pane lg:w-[400px]"
      >
        <div className="flex h-16 items-center border-b border-border px-5">
          <Skeleton className="h-5 w-24" />
        </div>
        <div className="flex flex-col gap-1 p-3">
          <SkeletonRows />
        </div>
      </div>
      <div
        aria-hidden
        className="hidden flex-1 rounded-pane bg-card md:block"
      />
    </div>
  );
}
