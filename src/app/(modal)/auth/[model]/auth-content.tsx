"use client";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useParams } from "next/navigation";
import { useState, useEffect, type FormEvent } from "react";
import { onCLS, onFCP, onINP, onLCP, type Metric } from "web-vitals";
import { useI18n } from "@/components/i18n-provider";
import { authClient } from "@/lib/auth-client";

function reportWebVital(metric: Metric) {
  // 生产环境中建议上报到日志系统或分析平台
  console.log("[WebVitals]", metric.name, metric.value, metric.rating);
}

export default function AuthContent() {
  const [form, setForm] = useState({ username: "", password: "", email: "" });
  const [confirmPassword, setConfirmPassword] = useState("");
  const [notice, setNotice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { messages } = useI18n();
  const {
    data: session,
    isPending: sessionPending,
    refetch,
  } = authClient.useSession();

  useEffect(() => {
    onCLS(reportWebVital);
    onFCP(reportWebVital);
    onINP(reportWebVital);
    onLCP(reportWebVital);
  }, []);

  const { username, password, email } = form;

  const { model } = useParams();
  const mode = Array.isArray(model) ? model[0] : model;

  if (mode !== "login" && mode !== "reg") {
    return notFound();
  }
  const title =
    mode === "login"
      ? messages.auth.loginHeading
      : messages.auth.registerHeading;

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNotice("");

    if (mode === "reg" && password !== confirmPassword) {
      setNotice("两次输入的密码不一致");
      return;
    }

    setIsSubmitting(true);

    try {
      if (mode === "login") {
        const result = await authClient.signIn.email({
          email,
          password,
          rememberMe: true,
        });

        if (result.error) {
          setNotice(result.error.message || "登录失败，请检查账号密码");
          return;
        }

        setNotice(messages.auth.loginSuccess);
      } else {
        const result = await authClient.signUp.email({
          name: username,
          email,
          password,
        });

        if (result.error) {
          setNotice(result.error.message || "注册失败，请稍后重试");
          return;
        }

        setNotice(messages.auth.registerSuccess);
      }

      await refetch();
    } finally {
      setIsSubmitting(false);
    }
  };

  const loginWithGithub = async () => {
    setNotice("");
    await authClient.signIn.social({
      provider: "github",
      callbackURL: "/",
    });
  };

  const logout = async () => {
    setNotice("");
    const result = await authClient.signOut();
    if (result.error) {
      setNotice(result.error.message || "退出登录失败");
      return;
    }
    await refetch();
  };

  return (
    <div className="relative z-10 flex w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 shadow-[0_30px_90px_-40px_rgba(15,23,42,0.35)] backdrop-blur md:min-h-140">
      <aside className="hidden w-2/5 flex-col justify-between bg-linear-to-br from-sky-600 via-cyan-600 to-teal-500 p-8 text-white md:flex">
        <div>
          <p className="text-sm font-semibold tracking-[0.2em] text-cyan-100">
            AUTH CENTER
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-tight">
            {messages.auth.heroTitle}
          </h2>
          <p className="mt-4 text-sm leading-7 text-cyan-50/90">
            {messages.auth.heroDesc}
          </p>
        </div>
        <p className="text-xs text-cyan-100/90">Secure · Smooth · Modern</p>
      </aside>

      <section className="flex w-full flex-1 flex-col p-6 sm:p-8">
        <div className="rounded-2xl bg-slate-100 p-1.5">
          <div className="grid grid-cols-2 gap-1.5">
            <Link
              href="/auth/login"
              className={`rounded-xl px-4 py-2.5 text-center text-sm font-semibold transition ${
                mode === "login"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {messages.auth.loginTab}
            </Link>
            <Link
              href="/auth/reg"
              className={`rounded-xl px-4 py-2.5 text-center text-sm font-semibold transition ${
                mode === "reg"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {messages.auth.registerTab}
            </Link>
          </div>
        </div>

        <div className="mt-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            {title}
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            {mode === "login"
              ? messages.auth.loginHint
              : messages.auth.registerHint}
          </p>
        </div>

        <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-700 dark:bg-slate-900/50">
          <p className="font-medium text-slate-700 dark:text-slate-200">
            {messages.auth.currentSession}
          </p>
          {sessionPending ? (
            <p className="mt-1 text-slate-500">{messages.common.loading}</p>
          ) : session?.user ? (
            <>
              <p className="mt-1 text-slate-600 dark:text-slate-300">
                {messages.auth.signedInAs}: {session.user.email}
              </p>
              <div className="mt-3">
                <Button type="button" variant="outline" onClick={logout}>
                  {messages.auth.logout}
                </Button>
              </div>
            </>
          ) : (
            <p className="mt-1 text-slate-500">{messages.auth.signedOut}</p>
          )}
        </div>

        <div className="mt-4">
          <Button type="button" variant="outline" onClick={loginWithGithub}>
            {messages.auth.githubLogin}
          </Button>
        </div>

        <div className="mt-4 min-h-6 text-sm text-red-500">
          {isSubmitting && <div>{messages.common.loading}</div>}
          {notice}
        </div>

        <form className="mt-4 w-full max-w-md" onSubmit={onSubmit}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="form-name">{messages.auth.name}</FieldLabel>
              <Input
                id="form-name"
                type="text"
                placeholder="Evil Rabbit"
                name="username"
                value={username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                required={mode === "reg"}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="form-email">
                {messages.auth.email}
              </FieldLabel>
              <Input
                id="form-email"
                type="email"
                name="email"
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="form-password">
                {messages.auth.password}
              </FieldLabel>
              <Input
                id="form-password"
                type="password"
                name="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
            </Field>

            {mode === "reg" && (
              <Field>
                <FieldLabel htmlFor="form-confirm-password">
                  {messages.auth.confirmPassword}
                </FieldLabel>
                <Input
                  id="form-confirm-password"
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  name="confirmPassword"
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </Field>
            )}

            <Field orientation="horizontal">
              <Button type="button" variant="outline">
                {messages.common.cancel}
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {mode === "login"
                  ? messages.auth.loginTab
                  : messages.auth.registerTab}
              </Button>
            </Field>
          </FieldGroup>
        </form>
      </section>
    </div>
  );
}
