"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useI18n } from "@/components/i18n-provider";
import { authClient } from "@/lib/auth-client";

export function AuthStatus() {
  const router = useRouter();
  const { messages } = useI18n();
  const { data: session, isPending } = authClient.useSession();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            router.refresh();
          },
        },
      });
    } finally {
      setLoggingOut(false);
    }
  };

  if (isPending) {
    return <div className="h-9 w-40" aria-hidden />;
  }

  if (session?.user) {
    const { name, image } = session.user;

    return (
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-2">
          {image ? (
            <Image
              src={image}
              alt={name}
              width={32}
              height={32}
              unoptimized
              className="h-8 w-8 rounded-full object-cover ring-2 ring-white/40"
            />
          ) : (
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-sky-500 to-teal-400 text-sm font-bold text-white ring-2 ring-white/40">
              {name.slice(0, 1).toUpperCase()}
            </div>
          )}
          <span className="max-w-32 truncate text-sm font-semibold text-white">
            {name}
          </span>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="rounded-md border border-white/30 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10 disabled:opacity-60"
        >
          {loggingOut ? messages.common.loading : messages.auth.logout}
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-3">
      <Link
        href="/auth/reg"
        className="rounded-md bg-blue-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-blue-700"
      >
        {messages.nav.register}
      </Link>
      <Link
        href="/auth/login"
        className="rounded-md bg-green-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-green-700"
      >
        {messages.nav.login}
      </Link>
    </div>
  );
}
