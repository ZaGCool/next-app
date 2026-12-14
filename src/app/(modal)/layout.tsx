import type { Metadata } from "next";
import { Geist, Geist_Mono, Zhi_Mang_Xing } from "next/font/google";
import "../globals.css";
import Link from "next/link";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import localFont from "next/font/local";
import Script from "next/script";
import { getI18n } from "@/i18n/server";
import { defaultLocale, type Locale } from "@/i18n/config";
import { getMessages, type Messages } from "@/i18n/messages";
import { I18nProvider } from "@/components/i18n-provider";
import { LocaleSwitcher } from "@/components/locale-switcher";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const zhiMangXing = Zhi_Mang_Xing({
  variable: "--font-zhi-mang-xing",
  weight: "400", //字体粗细
  display: "swap", //字体显示方式
});

const local = localFont({
  src: [
    {
      path: "./demo/font/ZhiyongDatongFont.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-zhi-yong-datong-font",
});
export const metadata: Metadata = {
  title: {
    default: "注册/登录",
    template: "%s | 注册/登录",
  },
  description: "注册/登录页面",
  keywords: ["注册", "登录", "注册/登录"],
  authors: [{ name: "ZaG", url: "https://example.com" }],
};

const fallbackMessages = getMessages(defaultLocale);

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={defaultLocale}
      className={`${geistSans.variable} ${local.variable} ${geistMono.variable} ${zhiMangXing.variable} h-full antialiased`}
    >
      <head>
        <Script
          id="vue-cdn"
          src="https://unpkg.com/vue@3/dist/vue.global.js"
          strategy="beforeInteractive"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Suspense
          fallback={
            <LayoutContent locale={defaultLocale} messages={fallbackMessages}>
              {children}
            </LayoutContent>
          }
        >
          <DynamicI18nContent>{children}</DynamicI18nContent>
        </Suspense>
      </body>
    </html>
  );
}

async function DynamicI18nContent({ children }: { children: React.ReactNode }) {
  const { locale, messages } = await getI18n();

  return (
    <LayoutContent locale={locale} messages={messages}>
      {children}
    </LayoutContent>
  );
}

function LayoutContent({
  children,
  locale,
  messages,
}: {
  children: React.ReactNode;
  locale: Locale;
  messages: Messages;
}) {
  return (
    <I18nProvider locale={locale} messages={messages}>
      <Link className="fixed top-4 left-4" href="/">
        <Button>{messages.common.backHome}</Button>
      </Link>
      <div className="fixed top-4 right-4 z-20">
        <Suspense fallback={<div className="h-8 w-22" />}>
          <LocaleSwitcher />
        </Suspense>
      </div>
      {children}
    </I18nProvider>
  );
}
