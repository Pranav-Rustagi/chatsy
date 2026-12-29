export function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <p
      id={id}
      role="alert"
      aria-live="polite"
      className="text-sm text-destructive"
    >
      {message}
    </p>
  );
}
