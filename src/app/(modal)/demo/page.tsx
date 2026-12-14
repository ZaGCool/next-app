// "use client";
import { Suspense } from "react";
import Script from "next/script";
import Image from "next/image";
import ServerCom from "./server-com";
import ClientCom from "./client-com";
import CacheCom from "./cache-com";
import img1 from "@public/window.svg";

/**
 * 当前测试页面 演示了 iconfont字体（谷歌字体 本地字体）、本地字体、服务端组件、客户端组件、缓存组件的使用
 * Script 标签演示了在服务端组件中使用 Vue 3 的方式
 * Image 的使用，包括本地图片（直接引入、静态导入、动态导入）和远程图片（远程url配置）、图片尺寸优化、格式优化、LCP优化、懒加载、优先加载策略等
 *
 */

export default function DemoPage() {
  const len = 5;
  return (
    <div className="flex flex-col flex-1 items-center justify-start pt-8 bg-zinc-50 font-sans dark:bg-black">
      <h1 className="font-zmx w-75 text-center text-3xl font-bold">
        欢迎来到演示页
      </h1>
      <h2 className="font-zdf">
        这是一个演示页面，展示了服务端组件、客户端组件、缓存组件以及本地字体的使用。
      </h2>
      <h3 className="font-mono">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo
        maxime provident accusamus ex commodi natus voluptatem magnam quo ab
        totam odit, nulla hic tenetur facilis non, quos vitae dolorum.
        Accusantium.
      </h3>
      <h3 className="font-sans">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo
        maxime provident accusamus ex commodi natus voluptatem magnam quo ab
        totam odit, nulla hic tenetur facilis non, quos vitae dolorum.
        Accusantium.
      </h3>
      <h3 className="font-zmx">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo
        maxime provident accusamus ex commodi natus voluptatem magnam quo ab
        totam odit, nulla hic tenetur facilis non, quos vitae dolorum.
        Accusantium.
      </h3>
      <Image src="/next.svg" width={100} height={100} alt="Next Logo" />
      <Image src={img1} alt="Window Logo" />
      {Array.from({ length: len }).map((_, index) => (
        <Image
          src={`https://eo-img.521799.xyz/i/pc/img${index + 1}.webp`}
          key={index}
          width={300}
          height={200}
          loading="eager"
          //   preload={index < 3} // 优先加载策略
          className="rounded-lg"
          alt={`Image ${index + 1}`}
        />
      ))}
      <hr />
      {import("@public/globe.svg").then((module) => {
        const Globe = module.default;
        return <Image src={Globe} alt="Globe Logo" />;
      })}
      <hr />

      <div id="app"></div>
      <div id="app2"></div>
      <Script id="vue-script" strategy="afterInteractive">
        {`const { createApp } = Vue;
            createApp({
              template: '<div>{{ message }}</div>',
              data() {
                return {
                  message: "Nextjs +  Vue 3!",
                };
              },
            }).mount("#app");`}
      </Script>
      <Script
        id="vue-str"
        strategy="afterInteractive"
        // onReady={() => {
        //   console.log("Script is ready");
        // }}
        dangerouslySetInnerHTML={{
          __html: `
           
            createApp({
              template: '<div>{{ message }}</div>',
              setup() {
                return {
                  message: "innerHTML !",
                };
              },
            }).mount("#app2");
          `,
        }}
      />
      <hr />
      <CacheCom />
      <hr />
      <Suspense fallback={<div>Loading...</div>}>
        <ServerCom />
      </Suspense>
      <hr />
      <ClientCom />
      <hr />
    </div>
  );
}
