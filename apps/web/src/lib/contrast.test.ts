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

// Documented exception: the bright light-mode orange fill (primary) is 2.4:1 against
// the pane; buttons and badges are identified by their dark-ink text, not by fill edge.
const pairs: [string, string, number][] = [
  ["foreground", "background", 4.5],
  ["foreground", "pane", 4.5],
  ["foreground", "selected", 4.5],
  ["foreground", "hover", 4.5],
  ["card-foreground", "card", 4.5],
  ["popover-foreground", "popover", 4.5],
  ["primary-foreground", "primary", 4.5],
  ["secondary-foreground", "secondary", 4.5],
  ["accent-foreground", "accent", 4.5],
  ["destructive-foreground", "destructive", 4.5],
  ["destructive", "pane", 4.5],
  ["muted-foreground", "background", 4.5],
  ["muted-foreground", "pane", 4.5],
  ["muted-foreground", "field", 4.5],
  ["muted-foreground", "selected", 4.5],
  ["muted-foreground", "hover", 4.5],
  ["link", "background", 4.5],
  ["link", "pane", 4.5],
  ["link", "selected", 4.5],
  ["bubble-out-foreground", "bubble-out", 4.5],
  ["bubble-out-meta", "bubble-out", 4.5],
  ["foreground", "bubble-in", 4.5],
  ["foreground", "chip", 4.5],
  ["muted-badge-foreground", "muted-badge", 4.5],
  ["ring", "pane", 3],
  ["ring", "background", 3],
  ["input", "pane", 3],
];

describe.each([
  ["light", ":root"],
  ["dark", "\\.dark"],
])("%s theme contrast", (_, selector) => {
  const t = resolved(selector);
  it.each(pairs)("%s on %s is at least %d:1", (fg, bg, min) => {
    expect(ratio(t[fg], t[bg])).toBeGreaterThanOrEqual(min);
  });
});
