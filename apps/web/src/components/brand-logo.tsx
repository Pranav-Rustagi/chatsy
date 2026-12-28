import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";

export function BrandLogo() {
  const t = useTranslations("app");

  return (
    <Link
      href="/chats"
      aria-label={t("name")}
      className="mt-2 inline-flex size-11 shrink-0 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Image
        src="/icons/icon.svg"
        alt=""
        width={44}
        height={44}
        unoptimized
        priority
        className="size-11"
      />
    </Link>
  );
}
