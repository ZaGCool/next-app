"use client";
import { useState, useEffect } from "react";

export default function ClientCom() {
  const [count, setCount] = useState(0);
  console.log("ClientCom render, count:", count);
  useEffect(() => {
    console.log("ClientCom mounted", document, window);
    return () => {
      console.log("ClientCom unmounted");
    };
  }, []);
  return (
    <div className="flex flex-col flex-1 items-center justify-start pt-8 bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-3xl font-bold">欢迎来到客户端组件演示页</h1>
      <p className="mt-4 text-lg text-gray-700 dark:text-gray-300">
        当前计数: {count}
      </p>
      <button
        className="mt-4 rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
        onClick={() => setCount(count + 1)}
      >
        增加计数
      </button>
    </div>
  );
}
