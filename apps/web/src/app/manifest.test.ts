import { beforeAll, describe, expect, it, vi } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { createTranslator } from "next-intl";
import messages from "../../messages/en.json";
import manifest from "./manifest";

vi.mock("next-intl/server", () => ({
  getTranslations: async (namespace: "app") =>
    createTranslator({ locale: "en", messages, namespace }),
}));

describe("web app manifest", () => {
  let m: Awaited<ReturnType<typeof manifest>>;
  beforeAll(async () => {
    m = await manifest();
  });

  it("has the fields required for install", () => {
    expect(m.name).toBe("Chatsy");
    expect(m.short_name).toBeTruthy();
    expect(m.start_url).toBe("/");
    expect(m.scope).toBe("/");
    expect(m.theme_color).toMatch(/^#[0-9a-f]{6}$/i);
    expect(m.background_color).toMatch(/^#[0-9a-f]{6}$/i);
  });

  it("opens standalone", () => {
    expect(m.display).toBe("standalone");
  });

  it("has 192, 512 and maskable icons that exist on disk", () => {
    const icons = m.icons ?? [];
    const has = (sizes: string, purpose: string) =>
      icons.some(
        (i) =>
          i.sizes === sizes && i.purpose === purpose && i.type === "image/png",
      );
    expect(has("192x192", "any")).toBe(true);
    expect(has("512x512", "any")).toBe(true);
    expect(has("512x512", "maskable")).toBe(true);
    for (const icon of icons) {
      expect(existsSync(join(process.cwd(), "public", icon.src))).toBe(true);
    }
  });
});
