import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "聊天室",
  description: "聊天室描述",
  keywords: ["聊天室", "聊天", "实时聊天"],
};
export default function ChatLayout({ children }: LayoutProps<"/chat">) {
  return <div>{children}</div>;
}
