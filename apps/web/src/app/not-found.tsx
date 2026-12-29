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
    <main className="flex flex-1 items-center justify-center p-4">
      <EmptyState
        className="w-full max-w-md flex-none rounded-pane bg-card py-12"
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
