"use client";

import { ErrorState } from "@/components/state-view";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="flex flex-1 p-3 md:p-4">
      <ErrorState className="rounded-[28px] bg-card" onRetry={reset} />
    </main>
  );
}
