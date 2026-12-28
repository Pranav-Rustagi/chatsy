import type { LucideIcon } from "lucide-react";
import { AlertTriangle } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type EmptyStateProps = {
  icon?: LucideIcon;
  title: string;
  description?: string;
  className?: string;
  children?: ReactNode;
};

export function EmptyState({
  icon: Icon,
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
      {Icon && <Icon className="size-10 text-muted-foreground" aria-hidden />}
      <h2 className="text-base font-semibold">{title}</h2>
      {description && (
        <p className="max-w-xs text-sm text-muted-foreground">{description}</p>
      )}
      {children}
    </div>
  );
}

export function ErrorState({
  title = "Something went wrong",
  description = "Try again, or come back in a moment.",
  onRetry,
  className,
}: {
  title?: string;
  description?: string;
  onRetry: () => void;
  className?: string;
}) {
  return (
    <div role="alert" data-pane-state className="flex flex-1 flex-col">
      <EmptyState
        icon={AlertTriangle}
        title={title}
        description={description}
        className={className}
      >
        <Button variant="outline" onClick={onRetry}>
          Try again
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

export function ListSkeleton({ label = "Loading" }: { label?: string }) {
  return (
    <div role="status" aria-live="polite" className="flex flex-col gap-1 p-2">
      <span className="sr-only">{label}</span>
      <SkeletonRows />
    </div>
  );
}

export function PaneSkeleton({ label = "Loading" }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      data-pane-state
      className="flex flex-1 flex-col"
    >
      <span className="sr-only">{label}</span>
      <div
        aria-hidden
        className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-4"
      >
        <Skeleton className="size-9 rounded-full" />
        <Skeleton className="h-4 w-32" />
      </div>
      <div aria-hidden className="flex flex-1 flex-col gap-3 p-4">
        <Skeleton className="h-10 w-2/3" />
        <Skeleton className="ml-auto h-10 w-1/2" />
        <Skeleton className="h-10 w-3/5" />
      </div>
    </div>
  );
}

export function ShellFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex h-dvh w-full bg-background"
    >
      <span className="sr-only">Loading Chatsy</span>
      <div
        aria-hidden
        className="hidden w-16 shrink-0 border-r border-border bg-card md:block"
      />
      <div
        aria-hidden
        className="flex min-w-0 flex-1 flex-col bg-card md:w-[400px] md:flex-none"
      >
        <div className="flex h-14 items-center border-b border-border px-4">
          <Skeleton className="h-5 w-24" />
        </div>
        <div className="flex flex-col gap-1 p-2">
          <SkeletonRows />
        </div>
      </div>
      <div aria-hidden className="hidden flex-1 md:block" />
    </div>
  );
}
