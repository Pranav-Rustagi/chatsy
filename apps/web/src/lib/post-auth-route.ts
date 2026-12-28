import type { User } from "@supabase/supabase-js";

export function postAuthRoute(user: User | null | undefined) {
  return user?.user_metadata?.onboarded === true ? "/chats" : "/onboarding";
}
