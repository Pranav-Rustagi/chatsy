import { z } from "zod";

const URL_VAR = "NEXT_PUBLIC_SUPABASE_URL";
const KEY_VAR = "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY";
const LEGACY_KEY_VAR = "NEXT_PUBLIC_SUPABASE_ANON_KEY";

const schema = z.object({
  url: z.url(),
  key: z.string().min(1),
});

export function getEnv() {
  const parsed = schema.safeParse({
    url: process.env.NEXT_PUBLIC_SUPABASE_URL,
    key:
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  });
  if (parsed.success) return parsed.data;

  const names = parsed.error.issues.map((issue) =>
    issue.path[0] === "url" ? URL_VAR : `${KEY_VAR} (or ${LEGACY_KEY_VAR})`,
  );
  const problems = [...new Set(names)].join(", ");
  console.error(
    `Supabase is not configured: missing or invalid ${problems}. See the Authentication section of the README.`,
  );
  throw parsed.error;
}
