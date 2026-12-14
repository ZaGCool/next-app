import type { NextConfig } from "next";
import createMDX from "@next/mdx";
import { PHASE_DEVELOPMENT_SERVER, PHASE_TYPE } from "next/constants";

const withMDX = createMDX({
  //extension: /\.(md|mdx)$/ 默认只支持mdx文件,如果想额外支持md文件编写次行代码。
});

const createNextConfig = (phase: PHASE_TYPE): NextConfig => {
  const nextConfig: NextConfig = {
    /* config options here */
    pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
    cacheComponents: true,
    partialPrefetching: true,
    reactStrictMode: false,
    turbopack: {
      rules: {
        "*.css": {
          loaders: ["@tailwindcss/turbopack"],
          as: "*.css",
        },
        "*.module.less": {
          loaders: ["less-loader"],
          as: "*.module.css",
        },
        "*.less": {
          loaders: ["less-loader"],
          as: "*.css",
        },
      },
    },
    // assetPrefix: 'https://cdn.example.com', // 静态资源前缀
    // basePath: '/docs', // 基础路径
    // compress: true, // 压缩
    // generateEtags: false, // 关闭生成ETag 默认开启
    devIndicators: false, // 关闭开发指示器
    headers: async () => {
      return [
        {
          source: "/api/:path*",
          headers: [
            { key: "Access-Control-Allow-Origin", value: "*" },
            {
              key: "Access-Control-Allow-Methods",
              value: "GET, POST, PUT, DELETE, OPTIONS",
            },
            {
              key: "Access-Control-Allow-Headers",
              value: "Content-Type, Authorization",
            },
          ],
        },
        {
          source: "/user/:path*",
          headers: [{ key: "x-custom-header", value: "zagcool" }],
        },
      ];
    },
    images: {
      formats: ["image/avif", "image/webp"],
      deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840], // 设备尺寸
      imageSizes: [16, 32, 48, 64, 96, 128, 256, 384], // 图片尺寸
      remotePatterns: [
        {
          protocol: "https",
          hostname: "eo-img.521799.xyz",
          pathname: "/**",
        },
        {
          protocol: "https",
          hostname: "picsum.photos",
          pathname: "/**",
        },
      ],
    },
  };
  if (phase === PHASE_DEVELOPMENT_SERVER) {
    nextConfig.reactCompiler = true;
  }
  console.log("Next.js configuration:", nextConfig);
  return withMDX(nextConfig);
};

export default createNextConfig;
