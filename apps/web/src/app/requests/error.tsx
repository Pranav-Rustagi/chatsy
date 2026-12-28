"use client";

import { ErrorState } from "@/components/state-view";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return <ErrorState title="Could not load requests" onRetry={reset} />;
}
