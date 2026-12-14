"use client";
import { useChat } from "@ai-sdk/react";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { MarkdownHooks } from "react-markdown";
import rehypePrettyCode from "rehype-pretty-code";
import remarkGfm from "remark-gfm";
import { useI18n } from "@/components/i18n-provider";

const prettyCodeOptions = {
  theme: {
    dark: "github-dark",
    light: "github-light",
  },
  keepBackground: false,
};

export default function ChatPage() {
  const [input, setInput] = useState("");
  const { messages, sendMessage } = useChat({});
  const { messages: i18n } = useI18n();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex flex-col flex-1 items-center justify-start pt-8 bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-3xl font-bold">{i18n.chat.title}</h1>
      <div className="w-full max-w-2xl p-4 ">
        <div className="flex flex-col space-y-4 border border-blue-500 h-100 overflow-y-auto overflow-x-hidden">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex items-start gap-2 justify-start  ${
                message.role === "user" && "flex-row-reverse"
              }`}
            >
              <div
                className={`mt-3 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                  message.role === "user"
                    ? "bg-blue-100 text-blue-700"
                    : "bg-emerald-100 text-emerald-700"
                }`}
              >
                {message.role === "user" ? "U" : "AI"}
              </div>
              <div
                className={`rounded-lg m-2 ml-0 p-2 w-fit ${
                  message.role === "user"
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-black"
                }`}
              >
                {message.parts.map((part, partIndex) => {
                  switch (part.type) {
                    case "text":
                      return (
                        <span key={partIndex}>
                          <MarkdownHooks
                            fallback={
                              <span className="text-zinc-500">...</span>
                            }
                            remarkPlugins={[remarkGfm]}
                            rehypePlugins={[
                              [rehypePrettyCode, prettyCodeOptions],
                            ]}
                          >
                            {part.text}
                          </MarkdownHooks>
                        </span>
                      );
                    case "source-url":
                      return (
                        <Image
                          key={part.sourceId}
                          src={part.url}
                          alt={part.title || ""}
                          className="max-w-full rounded"
                        />
                      );
                    default:
                      return null;
                  }
                })}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage({ text: input });
            setInput("");
          }}
          className="mt-4 flex space-x-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 rounded-lg border border-gray-300 p-2"
            placeholder={i18n.chat.inputPlaceholder}
          />
          <button
            type="submit"
            className="rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
          >
            {i18n.chat.send}
          </button>
        </form>
      </div>
    </div>
  );
}
