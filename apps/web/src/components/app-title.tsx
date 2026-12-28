import { useTranslations } from "next-intl";

export function AppTitle() {
  const t = useTranslations("app");
  return <h1 className="text-4xl font-semibold">{t("name")}</h1>;
}
