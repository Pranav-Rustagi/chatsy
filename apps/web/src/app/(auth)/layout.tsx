import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-dvh flex-1 items-center justify-center bg-canvas p-4 text-foreground">
      <div className="w-full max-w-md rounded-pane bg-card p-6 [overflow-wrap:anywhere] sm:p-8">
        {children}
      </div>
    </main>
  );
}
