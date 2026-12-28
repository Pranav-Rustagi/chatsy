import { describe, expect, it } from "vitest";
import { resolveLocale } from "./resolve-locale";

describe("resolveLocale", () => {
  it("prefers the user setting over cookie and browser language", () => {
    expect(
      resolveLocale({ setting: "en", cookie: "xx", acceptLanguage: "fr" }),
    ).toBe("en");
  });

  it("uses the cookie when there is no valid setting", () => {
    expect(
      resolveLocale({ setting: "xx", cookie: "en", acceptLanguage: "fr" }),
    ).toBe("en");
  });

  it("uses the browser language when setting and cookie are missing", () => {
    expect(
      resolveLocale({ cookie: "xx", acceptLanguage: "fr;q=0.9, en-GB;q=0.8" }),
    ).toBe("en");
  });

  it("honours the quality order of the browser language", () => {
    expect(resolveLocale({ acceptLanguage: "en;q=0.1, en-US;q=0.9" })).toBe(
      "en",
    );
  });

  it("falls back to the default locale", () => {
    expect(resolveLocale({})).toBe("en");
    expect(resolveLocale({ acceptLanguage: "fr, de;q=0.5" })).toBe("en");
  });
});
