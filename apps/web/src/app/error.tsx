"use client";

import { ErrorState } from "@/components/state-view";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="flex flex-1 items-center justify-center p-4">
      <div className="flex w-full max-w-md">
        <ErrorState className="rounded-pane bg-card py-12" onRetry={reset} />
      </div>
    </main>
  );
}
