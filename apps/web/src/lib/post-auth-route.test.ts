import type { User } from "@supabase/supabase-js";
import { describe, expect, it } from "vitest";
import { postAuthRoute } from "@/lib/post-auth-route";

const user = (metadata: Record<string, unknown>) =>
  ({ user_metadata: metadata }) as User;

describe("postAuthRoute", () => {
  it("sends onboarded users to chats", () => {
    expect(postAuthRoute(user({ onboarded: true }))).toBe("/chats");
  });

  it.each([
    ["no flag", user({})],
    ["a false flag", user({ onboarded: false })],
    ["a non-boolean flag", user({ onboarded: "true" })],
    ["no user", null],
  ])("sends users with %s to onboarding", (_, u) => {
    expect(postAuthRoute(u)).toBe("/onboarding");
  });
});
