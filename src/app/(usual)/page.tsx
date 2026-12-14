import Link from "next/link";
import { Suspense } from "react";
import { getI18n } from "@/i18n/server";
import { defaultLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

async function getData() {
  const res = await fetch(`${process.env.API_URL}/api/user`);
  const data = await res.json();
  return (
    <ul className="mt-4 space-y-2">
      {data.users.map((user: { id: number; name: string }) => (
        <li key={user.id}>
          <Link
            href={`/user?userId=${user.id}`}
            className="p-4 bg-white rounded shadow dark:bg-gray-800 block"
          >
            <h2 className="text-xl font-semibold">{user.name}</h2>
          </Link>
        </li>
      ))}
    </ul>
  );
}

const fallbackMessages = getMessages(defaultLocale);

export default function Home() {
  return (
    <Suspense fallback={<HomeContent messages={fallbackMessages} />}>
      <HomeI18nContent />
    </Suspense>
  );
}

async function HomeI18nContent() {
  const { messages } = await getI18n();
  return <HomeContent messages={messages} />;
}

function HomeContent({ messages }: { messages: typeof fallbackMessages }) {
  return (
    <div className="p-8 bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-3xl font-bold">{messages.home.title}</h1>

      {/* 渲染一个用户列表 点击后跳转到用户页面，通过？携带用户id传递过去 */}
      <Suspense fallback={<div>{messages.common.loading}</div>}>
        {getData()}
      </Suspense>
    </div>
  );
}
