export function AuthHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mb-3 grid gap-3">
      <h1 className="text-4xl leading-[1.1] font-bold tracking-tight text-balance">
        {title}
      </h1>
      <p className="text-base leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
