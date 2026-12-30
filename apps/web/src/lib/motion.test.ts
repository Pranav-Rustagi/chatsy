import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(join(__dirname, "../app/globals.css"), "utf8");

describe("motion", () => {
  const reduced = css.slice(css.indexOf("prefers-reduced-motion"));

  it("collapses animations and transitions under reduced motion", () => {
    expect(reduced).toMatch(/animation-duration:\s*0\.01ms/);
    expect(reduced).toMatch(/animation-iteration-count:\s*1/);
    expect(reduced).toMatch(/animation-delay:\s*0s/);
    expect(reduced).toMatch(/transition-duration:\s*0\.01ms/);
  });

  it("defines the motion tokens", () => {
    for (const token of [
      "--ease-soft",
      "--duration-fast",
      "--duration-base",
      "--duration-slow",
    ]) {
      expect(css).toContain(token);
    }
  });
});

describe("scene motion under reduced motion", () => {
  it("stops every illustration loop and leaves the settled layout", () => {
    expect(css).toMatch(
      /@media \(prefers-reduced-motion: reduce\) {\s*\.scene-float,[^}]*\.scene-blink\s*{\s*animation:\s*none !important/,
    );
    expect(css).not.toContain("infinite !important");
  });

  it("hides sequenced bubbles during their delay", () => {
    expect(css).toMatch(/scene-seq var\(--t, 10s\)[^;]*infinite\s+backwards/);
  });
});
