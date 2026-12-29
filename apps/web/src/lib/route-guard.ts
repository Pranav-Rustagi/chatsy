import type { User } from "@supabase/supabase-js";
import { postAuthRoute } from "@/lib/post-auth-route";
import { PROTECTED_PREFIXES, safeNext } from "@/lib/safe-next";

const AUTH_PAGES = ["/login", "/signup", "/forgot-password", "/reset-password"];
const SIGNED_IN_ONLY = [...PROTECTED_PREFIXES, "/onboarding"];

const within = (pathname: string, prefix: string) =>
  pathname === prefix || pathname.startsWith(`${prefix}/`);

export function guardRedirect(
  pathname: string,
  search: string,
  user: User | null,
): string | null {
  if (!user && SIGNED_IN_ONLY.some((p) => within(pathname, p))) {
    const next = safeNext(`${pathname}${search}`);
    return next ? `/login?next=${encodeURIComponent(next)}` : "/login";
  }
  if (user && AUTH_PAGES.some((p) => within(pathname, p))) {
    return postAuthRoute(
      user,
      safeNext(new URLSearchParams(search).get("next")),
    );
  }
  return null;
}
