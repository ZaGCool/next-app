// "use client";
// import { useParams } from "next/navigation";

import { Suspense } from "react";
import type { Article, WithContext } from "schema-dts";

type Params = Promise<{ id: string[] }>;

type ArticleDetail = {
  id: number;
  title: string;
  description: string;
  content: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
  author: {
    id: number;
    name: string;
    email: string;
  };
};

async function getArticleDetail(id: string) {
  const res = await fetch(`${process.env.API_URL}/api/article/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    return null;
  }

  const data = (await res.json()) as { article?: ArticleDetail };
  return data.article ?? null;
}

async function ArticleContentCom({ params }: { params: Params }) {
  const idParts = (await params).id;
  const id = idParts?.[0] ?? "";
  const article = id ? await getArticleDetail(id) : null;

  const jsonLd: WithContext<Article> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article?.title ?? "文章详情",
    description: article?.description ?? "文章详情内容",
    articleBody: article?.content ?? "",
    datePublished: article?.createdAt,
    dateModified: article?.updatedAt,
    author: article
      ? {
          "@type": "Person",
          name: article.author.name,
        }
      : undefined,
  };

  if (!id) {
    return (
      <div className="rounded-3xl border border-zinc-200 bg-white/80 p-8 text-zinc-600 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300">
        <p>缺少文章 id，请使用类似 /article/1 的地址访问。</p>
      </div>
    );
  }

  if (!article) {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <div className="rounded-3xl border border-rose-200 bg-rose-50/80 p-8 text-rose-700 shadow-sm dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300">
          <p>未找到 ID 为 {id} 的文章。</p>
        </div>
      </>
    );
  }

  const createdAtText = new Date(article.createdAt).toLocaleString("zh-CN");
  const updatedAtText = new Date(article.updatedAt).toLocaleString("zh-CN");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <article className="overflow-hidden rounded-3xl border border-zinc-200 bg-white/90 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/90">
        <header className="relative border-b border-zinc-200 px-6 py-8 dark:border-zinc-800 sm:px-8">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-cyan-200/50 blur-3xl dark:bg-cyan-700/30" />
          <div className="relative z-10 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                文章 ID: {article.id}
              </span>
              <span
                className={`rounded-full border px-3 py-1 ${
                  article.published
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300"
                    : "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300"
                }`}
              >
                {article.published ? "已发布" : "未发布"}
              </span>
            </div>

            <h1 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-4xl">
              {article.title}
            </h1>
            <p className="max-w-3xl text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base">
              {article.description}
            </p>
          </div>
        </header>

        <section className="grid gap-6 px-6 py-8 sm:px-8 lg:grid-cols-[1fr_260px]">
          <div className="rounded-2xl bg-zinc-50 p-5 text-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-200">
            <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              正文内容
            </h2>
            <p className="whitespace-pre-wrap text-sm leading-8 sm:text-base">
              {article.content}
            </p>
          </div>

          <aside className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="text-sm font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
              文章信息
            </h3>
            <div className="space-y-2 text-sm text-zinc-600 dark:text-zinc-300">
              <p>
                作者:{" "}
                <span className="font-medium text-zinc-900 dark:text-zinc-100">
                  {article.author.name}
                </span>
              </p>
              <p className="break-all">邮箱: {article.author.email}</p>
              <p>创建时间: {createdAtText}</p>
              <p>更新时间: {updatedAtText}</p>
            </div>
          </aside>
        </section>
      </article>
    </>
  );
}

export default function ArticleDetail({ params }: { params: Params }) {
  //   const params = useParams();
  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_10%_10%,#cffafe,transparent_35%),radial-gradient(circle_at_90%_15%,#fef3c7,transparent_30%),linear-gradient(to_bottom,#fafafa,#f4f4f5)] px-4 py-10 font-sans dark:bg-[radial-gradient(circle_at_10%_10%,#164e63,transparent_35%),radial-gradient(circle_at_90%_15%,#78350f,transparent_30%),linear-gradient(to_bottom,#09090b,#111827)] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Suspense
          fallback={
            <div className="rounded-3xl border border-zinc-200 bg-white/80 p-8 text-zinc-600 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300">
              加载中...
            </div>
          }
        >
          <ArticleContentCom params={params} />
        </Suspense>
      </div>
    </div>
  );
}
