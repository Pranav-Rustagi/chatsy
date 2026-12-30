import { cn } from "@/lib/utils";

export function FieldError({
  id,
  message,
  className,
}: {
  id: string;
  message?: string;
  className?: string;
}) {
  return (
    <p
      id={id}
      role="alert"
      aria-live="polite"
      className={cn(
        "mt-1.5 text-sm text-destructive not-empty:animate-reveal empty:mt-0",
        className,
      )}
    >
      {message}
    </p>
  );
}
