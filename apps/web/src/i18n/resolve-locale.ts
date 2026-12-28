import { defaultLocale, isLocale, type Locale } from "./config";

export type LocaleSources = {
  setting?: string | null;
  cookie?: string | null;
  acceptLanguage?: string | null;
};

function fromAcceptLanguage(header?: string | null): Locale | undefined {
  const ranked = (header ?? "")
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: q === undefined ? 1 : Number(q) };
    })
    .filter(({ tag, q }) => tag && q > 0)
    .sort((a, b) => b.q - a.q);
  for (const { tag } of ranked) {
    const match = [tag, tag.split("-")[0]].find(isLocale);
    if (match) return match;
  }
}

export function resolveLocale({
  setting,
  cookie,
  acceptLanguage,
}: LocaleSources): Locale {
  if (isLocale(setting)) return setting;
  if (isLocale(cookie)) return cookie;
  return fromAcceptLanguage(acceptLanguage) ?? defaultLocale;
}
