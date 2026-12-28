"use client";

import { useTranslations } from "next-intl";
import { ErrorState } from "@/components/state-view";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  const t = useTranslations("errors");
  return <ErrorState title={t("requests")} onRetry={reset} />;
}
