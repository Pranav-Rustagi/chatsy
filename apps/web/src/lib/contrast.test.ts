import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(join(__dirname, "../app/globals.css"), "utf8");

function tokens(selector: string) {
  const block = css.match(new RegExp(`${selector}\\s*{([^}]*)}`))![1];
  return Object.fromEntries(
    [...block.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6}|var\(--[\w-]+\))/gi)].map(
      (m) => [m[1], m[2]],
    ),
  );
}

function resolved(selector: string) {
  const own = tokens(selector);
  const base = selector === ":root" ? own : { ...tokens(":root"), ...own };
  const resolve = (name: string): string => {
    const v = base[name];
    const ref = v.match(/^var\(--([\w-]+)\)$/);
    return ref ? resolve(ref[1]) : v;
  };
  return Object.fromEntries(Object.keys(base).map((k) => [k, resolve(k)]));
}

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const text: [string, string][] = [
  ["ink", "canvas"],
  ["ink", "pane"],
  ["ink", "tint"],
  ["ink", "tint-border"],
  ["ink-muted", "canvas"],
  ["ink-muted", "pane"],
  ["ink-muted", "tint"],
  ["fill", "canvas"],
  ["fill", "pane"],
  ["fill", "tint"],
  ["fill-ink", "fill"],
  ["fill-ink", "fill-hover"],
  ["fill-ink", "fill-active"],
  ["pill-ink", "focus"],
  ["avatar-ink", "avatar"],
  ["danger", "canvas"],
  ["danger", "pane"],
  ["danger-ink", "danger"],
];

const nonText: [string, string][] = [
  ["input-border", "pane"],
  ["input-border", "canvas"],
  ["focus", "pane"],
  ["focus", "canvas"],
  ["fill", "pane"],
];

const roles = [
  "canvas",
  "pane",
  "divider",
  "input-border",
  "ink",
  "ink-muted",
  "fill",
  "fill-hover",
  "fill-active",
  "focus",
  "avatar",
  "tint",
  "tint-border",
];

describe.each([
  ["light", ":root"],
  ["dark", "\\.dark"],
])("%s theme", (_, selector) => {
  const t = resolved(selector);

  it.each(text)("%s text on %s is at least 4.5:1", (fg, bg) => {
    expect(ratio(t[fg], t[bg])).toBeGreaterThanOrEqual(4.5);
  });

  it.each(nonText)("%s against %s is at least 3:1", (fg, bg) => {
    expect(ratio(t[fg], t[bg])).toBeGreaterThanOrEqual(3);
  });

  it("keeps every role colour distinct", () => {
    expect(new Set(roles.map((r) => t[r])).size).toBe(roles.length);
  });
});
