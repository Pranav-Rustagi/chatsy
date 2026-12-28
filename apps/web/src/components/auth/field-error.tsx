export function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <p
      id={id}
      role="alert"
      aria-live="polite"
      className="min-h-4 text-sm text-destructive"
    >
      {message}
    </p>
  );
}
