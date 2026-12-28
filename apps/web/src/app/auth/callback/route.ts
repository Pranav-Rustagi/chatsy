import { NextResponse, type NextRequest } from "next/server";
import { postAuthRoute } from "@/lib/post-auth-route";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const { origin, searchParams } = request.nextUrl;
  const code = searchParams.get("code");
  if (code) {
    try {
      const { data, error } = await (
        await createClient()
      ).auth.exchangeCodeForSession(code);
      if (!error) {
        return NextResponse.redirect(`${origin}${postAuthRoute(data.user)}`);
      }
    } catch {
      return fail(origin);
    }
  }
  return fail(origin);
}

function fail(origin: string) {
  return NextResponse.redirect(`${origin}/login?error=oauth`);
}
