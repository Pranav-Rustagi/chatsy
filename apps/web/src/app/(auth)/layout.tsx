import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-dvh flex-1 items-center justify-center bg-canvas p-4 text-foreground">
      <div className="w-full max-w-md rounded-[28px] bg-card p-6 shadow-[0_1px_2px_rgb(0_0_0/.04)] sm:p-8">
        {children}
      </div>
    </main>
  );
}
