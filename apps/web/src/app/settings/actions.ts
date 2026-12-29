"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function signOut() {
  try {
    await (await createClient()).auth.signOut({ scope: "local" });
  } catch {}
  redirect("/login");
}
