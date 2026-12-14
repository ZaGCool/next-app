import type { Locale } from "./config";
import enUS from "./messages/en-US";
import zhCN from "./messages/zh-CN";

type DeepStringify<T> = T extends string
  ? string
  : {
      [K in keyof T]: DeepStringify<T[K]>;
    };

export type Messages = DeepStringify<typeof zhCN>;

export const dictionaries = {
  "zh-CN": zhCN,
  "en-US": enUS,
} as const satisfies Record<Locale, Messages>;

export function getMessages(locale: Locale): Messages {
  return dictionaries[locale];
}
