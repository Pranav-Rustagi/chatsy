import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import messages from "../../messages/en.json";

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.tsx?$/.test(name) && !/\.test\.|\.d\.ts$/.test(name)
      ? [path]
      : [];
  });
}

function has(key: string) {
  let node: unknown = messages;
  for (const part of key.split(".")) {
    if (typeof node !== "object" || node === null || !(part in node)) {
      return false;
    }
    node = (node as Record<string, unknown>)[part];
  }
  return typeof node === "string";
}

describe("message keys", () => {
  const srcDir = join(process.cwd(), "src");

  it("exist in en.json for every literal key used in source", () => {
    const missing: string[] = [];
    for (const file of sourceFiles(srcDir)) {
      const source = readFileSync(file, "utf8");
      const namespaces = [
        "",
        ...[
          ...source.matchAll(
            /(?:useTranslations|getTranslations)\("([\w.]+)"\)/g,
          ),
        ].map((m) => `${m[1]}.`),
      ];
      for (const m of source.matchAll(/\b(?:t|common)\(\s*"([\w.]+)"/g)) {
        if (!namespaces.some((ns) => has(ns + m[1]))) {
          missing.push(`${file}: ${m[1]}`);
        }
      }
    }
    expect(missing).toEqual([]);
  });

  it("have non-empty text", () => {
    const empty: string[] = [];
    const walk = (node: unknown, path: string) => {
      if (typeof node === "string") {
        if (!node.trim()) empty.push(path);
      } else if (node && typeof node === "object") {
        for (const [k, v] of Object.entries(node)) walk(v, `${path}.${k}`);
      }
    };
    walk(messages, "");
    expect(empty).toEqual([]);
  });
});
