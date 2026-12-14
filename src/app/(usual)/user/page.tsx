// import { useSearchParams } from "next/navigation";

import { Suspense } from "react";
import Image from "next/image";
import type { Product, WithContext } from "schema-dts";
import { getI18n } from "@/i18n/server";
import { defaultLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import Link from "next/link";

const fallbackMessages = getMessages(defaultLocale);

type SearchParams = Promise<{ userId?: string }>;

type UserDetail = {
  id: number;
  name: string;
  email: string;
  image?: string | null;
  description?: string | null;
  articles: Array<{
    id: number;
    title: string;
    description: string;
    content: string;
  }>;
};

async function getUserData(userId?: string) {
  if (!userId) {
    return null;
  }

  const reqUrl = `${process.env.API_URL}/api/user?id=${userId}`;
  const res = await fetch(reqUrl, { cache: "no-store" });

  if (!res.ok) {
    return null;
  }

  const data = (await res.json()) as { user?: UserDetail };
  return data.user ?? null;
}

// 组件内使用 Suspense 进行懒加载
async function ContentCom({
  searchParams,
  title,
  loadingText,
  userIdPrefix,
}: {
  searchParams: SearchParams;
  title: string;
  loadingText: string;
  userIdPrefix: string;
}) {
  const userId = (await searchParams).userId;
  const user = await getUserData(userId);

  const jsonLd: WithContext<Product> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: user?.name ?? title,
    image: user?.image ?? undefined,
    description: user?.description ?? loadingText,
  };

  if (!userId) {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <div className="rounded-3xl border border-zinc-200 bg-white/80 p-8 text-zinc-600 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300">
          <p>请在地址后追加 userId 参数，例如 ?userId=1</p>
        </div>
      </>
    );
  }

  if (!user) {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <div className="rounded-3xl border border-rose-200 bg-rose-50/80 p-8 text-rose-700 shadow-sm dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300">
          <p>
            未找到该用户，请确认 {userIdPrefix}: {userId}
          </p>
        </div>
      </>
    );
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <aside className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-linear-to-br from-white to-zinc-100 p-6 shadow-sm dark:border-zinc-800 dark:from-zinc-900 dark:to-zinc-950">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-cyan-200/50 blur-3xl dark:bg-cyan-700/30" />
          <div className="relative z-10 space-y-4">
            <div className="mx-auto h-24 w-24 overflow-hidden rounded-2xl ring-4 ring-white/70 dark:ring-zinc-800/80">
              {user.image ? (
                <Image
                  src={user.image}
                  alt={user.name}
                  width={96}
                  height={96}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-zinc-200 text-2xl font-bold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                  {user.name.slice(0, 1)}
                </div>
              )}
            </div>
            <div className="space-y-2 text-center">
              <p className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                {user.name}
              </p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                {user.email}
              </p>
              <p className="inline-flex rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-medium text-cyan-700 dark:border-cyan-900 dark:bg-cyan-950/40 dark:text-cyan-300">
                {userIdPrefix}: {userId}
              </p>
            </div>
            <p className="rounded-2xl bg-white/70 p-4 text-sm leading-6 text-zinc-600 dark:bg-zinc-900/60 dark:text-zinc-300">
              {user.description || "这个用户暂时还没有个人描述。"}
            </p>
          </div>
        </aside>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              相关文章
            </h2>
            <span className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
              共 {user.articles.length} 篇
            </span>
          </div>

          {user.articles.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-zinc-300 bg-zinc-50 p-8 text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900/40 dark:text-zinc-400">
              暂无关联文章。
            </div>
          ) : (
            <div className="space-y-4">
              {user.articles.map((article) => (
                <Link
                  key={article.id}
                  href={`/article/${article.id}`}
                  className="block"
                >
                  <article
                    key={article.id}
                    className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
                  >
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                      {article.description}
                    </p>
                    <div className="mt-4 rounded-2xl bg-zinc-50 p-4 text-sm leading-7 text-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-200">
                      {article.content}
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          )}
        </section>
      </section>
    </>
  );
}

export default function UserPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <Suspense
      fallback={
        <UserPageContent
          searchParams={searchParams}
          messages={fallbackMessages}
        />
      }
    >
      <UserPageI18nContent searchParams={searchParams} />
    </Suspense>
  );
}

async function UserPageI18nContent({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { messages } = await getI18n();
  return <UserPageContent searchParams={searchParams} messages={messages} />;
}

function UserPageContent({
  searchParams,
  messages,
}: {
  searchParams: SearchParams;
  messages: typeof fallbackMessages;
}) {
  // const searchParams = useSearchParams();
  // const userId = searchParams.get("userId");

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_10%_10%,#cffafe,transparent_35%),radial-gradient(circle_at_90%_15%,#fef3c7,transparent_30%),linear-gradient(to_bottom,#fafafa,#f4f4f5)] px-4 py-10 font-sans dark:bg-[radial-gradient(circle_at_10%_10%,#164e63,transparent_35%),radial-gradient(circle_at_90%_15%,#78350f,transparent_30%),linear-gradient(to_bottom,#09090b,#111827)] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="space-y-3">
          <h1 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl">
            {messages.user.title}
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            查看用户基本资料及其发布文章内容。
          </p>
        </div>

        <Suspense
          fallback={
            <div className="rounded-3xl border border-zinc-200 bg-white/80 p-8 text-zinc-600 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300">
              {messages.common.loading}
            </div>
          }
        >
          <ContentCom
            searchParams={searchParams}
            title={messages.user.title}
            loadingText={messages.common.loading}
            userIdPrefix={messages.user.userIdPrefix}
          />
        </Suspense>
      </div>
    </div>
  );
}
