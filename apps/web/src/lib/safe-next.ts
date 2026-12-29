export const PROTECTED_PREFIXES = ["/chats", "/requests", "/settings"] as const;

const ORIGIN = "http://safe.invalid";

export function safeNext(
  value: string | string[] | null | undefined,
): string | null {
  if (
    typeof value !== "string" ||
    !value ||
    !value.startsWith("/") ||
    value.startsWith("//")
  )
    return null;
  if (/[\\\u0000-\u001f\u007f]/.test(value)) return null;
  let url: URL;
  try {
    url = new URL(value, ORIGIN);
  } catch {
    return null;
  }
  if (url.origin !== ORIGIN) return null;
  const allowed = PROTECTED_PREFIXES.some(
    (p) => url.pathname === p || url.pathname.startsWith(`${p}/`),
  );
  return allowed ? `${url.pathname}${url.search}` : null;
}
