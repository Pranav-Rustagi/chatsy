import type { User } from "@supabase/supabase-js";
import { describe, expect, it } from "vitest";
import { guardRedirect } from "@/lib/route-guard";

const onboarded = { user_metadata: { onboarded: true } } as unknown as User;
const fresh = { user_metadata: {} } as unknown as User;

describe("guardRedirect signed out", () => {
  it.each([
    ["/chats", "", "/login?next=%2Fchats"],
    ["/chats/abc", "?x=1", "/login?next=%2Fchats%2Fabc%3Fx%3D1"],
    ["/requests", "", "/login?next=%2Frequests"],
    ["/settings", "", "/login?next=%2Fsettings"],
    ["/onboarding", "", "/login"],
  ])("redirects %s%s", (path, search, target) => {
    expect(guardRedirect(path, search, null)).toBe(target);
  });

  it.each(["/login", "/signup", "/forgot-password", "/reset-password", "/"])(
    "leaves %s alone",
    (path) => {
      expect(guardRedirect(path, "", null)).toBeNull();
    },
  );

  it("leaves unknown paths to the 404 page", () => {
    expect(guardRedirect("/nope", "", null)).toBeNull();
  });
});

describe("guardRedirect signed in", () => {
  it.each(["/login", "/signup", "/forgot-password", "/reset-password"])(
    "sends %s by the onboarding rule",
    (path) => {
      expect(guardRedirect(path, "", onboarded)).toBe("/chats");
      expect(guardRedirect(path, "", fresh)).toBe("/onboarding");
    },
  );

  it("honours a safe return target and ignores an unsafe one", () => {
    expect(guardRedirect("/login", "?next=%2Fsettings", onboarded)).toBe(
      "/settings",
    );
    expect(
      guardRedirect("/login", "?next=https%3A%2F%2Fx.test", onboarded),
    ).toBe("/chats");
  });

  it.each(["/chats", "/requests", "/settings", "/onboarding"])(
    "lets %s through",
    (path) => {
      expect(guardRedirect(path, "", onboarded)).toBeNull();
    },
  );
});
