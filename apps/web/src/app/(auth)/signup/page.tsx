import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { SignUpFlow } from "@/components/auth/sign-up-flow";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("auth.signUp");
  return { title: t("title") };
}

export default function SignUpPage() {
  return <SignUpFlow />;
}
