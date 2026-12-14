import Link from "next/link";
import { Suspense } from "react";
import { getI18n } from "@/i18n/server";
import { defaultLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "文章",
  description: "文章描述",
  keywords: ["文章", "文章列表", "文章页"],
};

const fallbackMessages = getMessages(defaultLocale);

async function FetchArticles() {
  const res = await fetch(`${process.env.API_URL}/api/article`);
  const { articles } = await res.json();
  return (
    <>
      {articles.map(
        (article: { id: string; title: string; description: string }) => (
          <li
            key={article.id}
            className="p-4 bg-white rounded shadow dark:bg-gray-800"
          >
            <h2 className="text-xl font-semibold">
              <Link
                href={`/article/${article.id}`}
                className="text-blue-500 hover:underline"
              >
                {article.title}
              </Link>
            </h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              {article.description}
            </p>
          </li>
        ),
      )}
    </>
  );
}

export default function Article() {
  return (
    <Suspense fallback={<ArticleContent messages={fallbackMessages} />}>
      <ArticleI18nContent />
    </Suspense>
  );
}

async function ArticleI18nContent() {
  const { messages } = await getI18n();
  return <ArticleContent messages={messages} />;
}

function ArticleContent({ messages }: { messages: typeof fallbackMessages }) {
  // 请求后端 文章接口 后去文章列表 渲染出来
  return (
    <div className="bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-3xl font-bold">{messages.article.title}</h1>
      {/* 渲染一些文章列表 */}
      <ul className="mt-4 space-y-2">
        <Suspense fallback={<li>{messages.common.loading}</li>}>
          <FetchArticles />
        </Suspense>
      </ul>
    </div>
  );
}
