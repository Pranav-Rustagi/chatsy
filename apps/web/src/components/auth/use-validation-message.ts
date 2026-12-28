import { useTranslations } from "next-intl";
import { PASSWORD_MAX, PASSWORD_MIN } from "@/lib/auth-schemas";

export function useValidationMessage() {
  const t = useTranslations("auth.validation");
  return (key: string) =>
    t(key as "emailInvalid", { min: PASSWORD_MIN, max: PASSWORD_MAX });
}
