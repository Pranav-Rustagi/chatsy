import { SearchX } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { EmptyState } from "@/components/state-view";
import { Button } from "@/components/ui/button";

export default async function NotFound() {
  const [t, common] = await Promise.all([
    getTranslations("notFound"),
    getTranslations("common"),
  ]);

  return (
    <main className="flex flex-1 p-3 md:p-4">
      <EmptyState
        className="rounded-[28px] bg-card"
        icon={SearchX}
        title={t("title")}
        description={t("description")}
      >
        <Button asChild>
          <Link href="/chats">{common("backToChats")}</Link>
        </Button>
      </EmptyState>
    </main>
  );
}
