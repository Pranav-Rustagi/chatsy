import { useTranslations } from "next-intl";
import { BrandScene } from "@/components/auth/brand-scene";

export function BrandPanel() {
  const t = useTranslations("auth.brand");

  return (
    <aside className="relative hidden flex-col items-center justify-center gap-12 overflow-hidden bg-background px-12 py-12 lg:flex">
      <BrandScene className="aspect-square h-auto w-[min(34rem,52vh,100%)] animate-enter-scale" />
      <div className="grid max-w-md animate-enter-up gap-3 text-center [animation-delay:250ms]">
        <p className="text-3xl leading-tight font-bold tracking-tight text-balance">
          {t("headline")}
        </p>
        <p className="text-base leading-relaxed text-muted-foreground">
          {t("description")}
        </p>
      </div>
    </aside>
  );
}
