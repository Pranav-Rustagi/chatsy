import { describe, expect, it } from "vitest";
import { safeNext } from "@/lib/safe-next";

describe("safeNext", () => {
  it.each([
    ["/chats", "/chats"],
    ["/chats/abc?x=1", "/chats/abc?x=1"],
    ["/requests", "/requests"],
    ["/settings/profile", "/settings/profile"],
    ["/chats#frag", "/chats"],
  ])("accepts %s", (input, expected) => {
    expect(safeNext(input)).toBe(expected);
  });

  it.each([
    ["nothing", null],
    ["an empty string", ""],
    ["an absolute URL", "https://evil.example/chats"],
    ["a protocol-relative URL", "//evil.example/chats"],
    ["a backslash path", "/\\evil.example"],
    ["an encoded backslash escape", "/chats\\..\\x"],
    ["a scheme", "javascript:alert(1)"],
    ["a relative path", "chats"],
    ["a control character", "/chats\n/x"],
    ["a path outside the allowlist", "/login"],
    ["a lookalike prefix", "/chatsevil"],
    ["a traversal out of the allowlist", "/chats/../login"],
    ["an auth callback", "/auth/callback"],
    ["repeated parameters", ["/chats", "/requests"]],
  ])("rejects %s", (_, input) => {
    expect(safeNext(input)).toBeNull();
  });
});
