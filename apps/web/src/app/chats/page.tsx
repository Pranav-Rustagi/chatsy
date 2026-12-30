import { getTranslations } from "next-intl/server";
import { EmptyState } from "@/components/state-view";

export default async function ChatsPage() {
  const t = await getTranslations("chats");

  return (
    <EmptyState
      illustration="wave"
      title={t("selectTitle")}
      description={t("selectDescription")}
    />
  );
}
