import type { Metadata } from "next";
import { AuthHeading } from "@/components/auth/auth-heading";
import { getTranslations } from "next-intl/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("onboarding");
  return { title: t("title") };
}

export default async function OnboardingPage() {
  const t = await getTranslations("onboarding");
  return <AuthHeading title={t("title")} description={t("description")} />;
}
