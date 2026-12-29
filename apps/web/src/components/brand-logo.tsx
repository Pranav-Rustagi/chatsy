import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";

export function BrandLogo() {
  const t = useTranslations("app");

  return (
    <Link
      href="/chats"
      aria-label={t("name")}
      className="inline-flex size-10 shrink-0 rounded-control outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Image
        src="/icons/icon.svg"
        alt=""
        width={40}
        height={40}
        unoptimized
        priority
        className="size-10"
      />
    </Link>
  );
}
