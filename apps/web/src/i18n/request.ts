import { cookies, headers } from "next/headers";
import { getRequestConfig } from "next-intl/server";
import { localeCookie } from "./config";
import { resolveLocale } from "./resolve-locale";
import { getUserLocaleSetting } from "./user-setting";

export default getRequestConfig(async () => {
  const [setting, cookieStore, headerStore] = await Promise.all([
    getUserLocaleSetting(),
    cookies(),
    headers(),
  ]);
  const locale = resolveLocale({
    setting,
    cookie: cookieStore.get(localeCookie)?.value,
    acceptLanguage: headerStore.get("accept-language"),
  });
  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
