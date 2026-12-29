import type { User } from "@supabase/supabase-js";

export function postAuthRoute(
  user: User | null | undefined,
  next?: string | null,
) {
  return user?.user_metadata?.onboarded === true
    ? (next ?? "/chats")
    : "/onboarding";
}
