import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-dvh flex-1 items-center justify-center bg-background p-4 text-foreground">
      <div className="w-full max-w-sm">{children}</div>
    </main>
  );
}
