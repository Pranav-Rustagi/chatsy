import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getEnv } from "./env";

const URL_VAR = "NEXT_PUBLIC_SUPABASE_URL";
const KEY_VAR = "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY";
const LEGACY_VAR = "NEXT_PUBLIC_SUPABASE_ANON_KEY";

describe("getEnv", () => {
  let error: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    vi.stubEnv(URL_VAR, "https://example.supabase.co");
    vi.stubEnv(KEY_VAR, "");
    vi.stubEnv(LEGACY_VAR, "");
    error = vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    error.mockRestore();
  });

  it("accepts the publishable key variable", () => {
    vi.stubEnv(KEY_VAR, "pub-key");
    expect(getEnv()).toEqual({
      url: "https://example.supabase.co",
      key: "pub-key",
    });
  });

  it("accepts the legacy variable", () => {
    vi.stubEnv(LEGACY_VAR, "legacy-key");
    expect(getEnv().key).toBe("legacy-key");
  });

  it("prefers the publishable variable when both are set", () => {
    vi.stubEnv(KEY_VAR, "pub-key");
    vi.stubEnv(LEGACY_VAR, "legacy-key");
    expect(getEnv().key).toBe("pub-key");
  });

  it("logs the missing key variable names without values and throws", () => {
    expect(() => getEnv()).toThrow();
    const message = String(error.mock.calls[0][0]);
    expect(message).toContain(KEY_VAR);
    expect(message).toContain(LEGACY_VAR);
    expect(message).not.toContain("example.supabase.co");
  });

  it("logs the URL variable name for an invalid URL without the value", () => {
    vi.stubEnv(KEY_VAR, "pub-key");
    vi.stubEnv(URL_VAR, "not-a-url-secret");
    expect(() => getEnv()).toThrow();
    const message = String(error.mock.calls[0][0]);
    expect(message).toContain(URL_VAR);
    expect(message).not.toContain("not-a-url-secret");
    expect(message).not.toContain("pub-key");
  });
});
