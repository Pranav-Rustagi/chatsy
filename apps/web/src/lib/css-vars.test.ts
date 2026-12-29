import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const root = join(__dirname, "..");
const css = readFileSync(join(root, "app/globals.css"), "utf8");
const defined = new Set([...css.matchAll(/--([\w-]+)\s*:/g)].map((m) => m[1]));

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory())
      return name === "preview" ? [] : files(path);
    return /\.(tsx?|css)$/.test(name) && !/\.test\./.test(name) ? [path] : [];
  });
}

describe("css variables", () => {
  it("only references variables defined in globals.css or set by a library", () => {
    const external = new Set([
      "f",
      "d",
      "t",
      "font-geist-sans",
      "font-geist-mono",
      "radix-dropdown-menu-content-available-height",
      "radix-dropdown-menu-trigger-width",
      "radix-dropdown-menu-content-transform-origin",
      "radix-tooltip-content-transform-origin",
      "tw-ring-offset-shadow",
      "tw-ring-shadow",
      "tw-shadow",
      "tw-shadow-color",
    ]);
    const missing: string[] = [];
    for (const file of files(root)) {
      const text = readFileSync(file, "utf8");
      const own = new Set(
        [...text.matchAll(/--([\w-]+)\s*:/g)].map((m) => m[1]),
      );
      for (const m of text.matchAll(/var\(--([\w-]+)/g)) {
        const name = m[1];
        if (!defined.has(name) && !own.has(name) && !external.has(name)) {
          missing.push(`${file.replace(root, "src")}: --${name}`);
        }
      }
    }
    expect(missing).toEqual([]);
  });
});
