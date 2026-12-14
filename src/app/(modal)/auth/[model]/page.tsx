// "use client";
import type { Metadata } from "next";
import { Suspense } from "react";
import AuthContent from "./auth-content";
import { getI18n } from "@/i18n/server";
import { defaultLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

export const metadata: Metadata = {
  title: "登录 / 注册",
};

export function generateStaticParams() {
  return [{ model: "login" }, { model: "reg" }];
}

const fallbackMessages = getMessages(defaultLocale);

export default function Auth() {
  return (
    <Suspense fallback={<AuthPageContent messages={fallbackMessages} />}>
      <AuthI18nContent />
    </Suspense>
  );
}

async function AuthI18nContent() {
  const { messages } = await getI18n();
  return <AuthPageContent messages={messages} />;
}

function AuthPageContent({ messages }: { messages: typeof fallbackMessages }) {
  return (
    <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_top,#dbeafe_0%,#f8fafc_45%,#ffffff_100%)] px-4 py-10 font-sans dark:bg-black">
      <div className="pointer-events-none absolute -left-20 top-8 h-56 w-56 rounded-full bg-sky-200/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-8 h-56 w-56 rounded-full bg-cyan-200/50 blur-3xl" />
      <Suspense fallback={<div>{messages.common.loading}</div>}>
        <AuthContent />
      </Suspense>
    </div>
  );
}
