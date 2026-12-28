import { LogIn } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { EmptyState } from "@/components/state-view";
import { Button } from "@/components/ui/button";

export default async function LoginPage() {
  const t = await getTranslations("login");

  return (
    <main className="flex flex-1 p-3 md:p-4">
      <EmptyState
        className="rounded-[28px] bg-card"
        icon={LogIn}
        title={t("title")}
        description={t("description")}
      >
        <Button asChild variant="outline">
          <Link href="/chats">{t("continue")}</Link>
        </Button>
      </EmptyState>
    </main>
  );
}
