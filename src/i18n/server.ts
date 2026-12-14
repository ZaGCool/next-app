import { cookies } from "next/headers";
import { defaultLocale, isValidLocale, type Locale } from "./config";
import { getMessages } from "./messages";

export async function getLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const value = cookieStore.get("locale")?.value;
  if (value && isValidLocale(value)) {
    return value;
  }
  return defaultLocale;
}

export async function getI18n() {
  const locale = await getLocale();
  return {
    locale,
    messages: getMessages(locale),
  };
}
