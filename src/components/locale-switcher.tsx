"use client";

import { useRouter } from "next/navigation";
import { useI18n } from "./i18n-provider";

export function LocaleSwitcher() {
  const router = useRouter();
  const { locale, messages } = useI18n();

  const switchLocale = (nextLocale: "zh-CN" | "en-US") => {
    if (nextLocale === locale) {
      return;
    }

    document.cookie = `locale=${nextLocale}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
    router.refresh();
  };

  return (
    <div className="flex items-center gap-2 text-sm text-white">
      <button
        type="button"
        onClick={() => switchLocale("zh-CN")}
        className={`rounded px-2 py-1 transition ${
          locale === "zh-CN"
            ? "bg-white text-black"
            : "bg-white/20 hover:bg-white/30"
        }`}
      >
        {messages.common.switchToZh}
      </button>
      <button
        type="button"
        onClick={() => switchLocale("en-US")}
        className={`rounded px-2 py-1 transition ${
          locale === "en-US"
            ? "bg-white text-black"
            : "bg-white/20 hover:bg-white/30"
        }`}
      >
        {messages.common.switchToEn}
      </button>
    </div>
  );
}
