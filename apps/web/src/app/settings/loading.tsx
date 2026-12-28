import { useTranslations } from "next-intl";
import { PaneSkeleton } from "@/components/state-view";

export default function Loading() {
  const t = useTranslations("settings");
  return <PaneSkeleton label={t("loading")} />;
}
