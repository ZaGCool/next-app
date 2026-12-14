import type { NextRequest } from "next/server";
import {
  // 发起流式文本生成（token-by-token）。
  streamText,
  // 把前端 UI 层消息结构转换成模型可消费的消息格式。
  convertToModelMessages,
  // 创建符合 AI SDK 协议的流式 Response。
  createUIMessageStreamResponse,
  // 将底层模型流包装为 UIMessage 流，便于前端消费。
  toUIMessageStream,
} from "ai";

import { createDeepSeek } from "@ai-sdk/deepseek";

// 使用 API Key 初始化 DeepSeek provider，后续通过 deepSeek("model-name") 选择具体模型。
const deepSeek = createDeepSeek({
  apiKey: process.env.DEEPSEEK_API_KEY,
});

// Next.js App Router 的 POST 路由处理函数。
export async function POST(req: NextRequest) {
  // 读取请求体：约定字段为 message，类型是 UIMessage 数组。
  const { messages } = await req.json();
  console.log("messages", messages);
  // 启动流式对话：
  // 1) 指定模型
  // 2) 转换消息格式
  // 3) 注入 system 提示词约束回答风格
  const result = streamText({
    model: deepSeek("deepseek-v4-flash"),
    messages: await convertToModelMessages(messages),
    system: "你是一个高级程序员，请根据用户的问题给出回答",
  });

  // 把模型输出的 token 流转换成前端可直接订阅的 UIMessage 流响应。
  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}
