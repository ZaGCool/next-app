import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return {
    //如果是通用规则，可以这样写，就直接是一个对象类似于掘金
    // rules: {
    //    userAgent: '*',
    //    allow: '/',
    //    disallow: '/private/',
    //  },
    //自定义爬虫机器人规则可以用数组形式，就是一个数组类似于哔哩哔哩
    rules: [
      {
        userAgent: "Googlebot", //搜索引擎爬虫的名称
        allow: "/", //允许访问的页面
        disallow: "/api/", //不允许访问的页面
        crawlDelay: 10, //访问间隔时间(Google机器人不支持该参数，其他部分爬虫机器人支持该参数)
      },
      {
        userAgent: "Baiduspider",
        allow: "/",
        disallow: "/api/",
        crawlDelay: 10,
      },
      {
        userAgent: "Bingbot",
        allow: "/",
        disallow: "/api/",
        crawlDelay: 10,
      },
      {
        userAgent: "YandexBot",
        allow: "/",
        disallow: "/api/",
        crawlDelay: 10,
      },
      {
        userAgent: "Sogou spider",
        allow: "/",
        disallow: "/api/",
        crawlDelay: 10,
      },
    ],
    // sitemap: "http://localhost:3000/sitemap.xml", //网站地图的URL
    // sitemap 仅支持单个字符串
    sitemap: [
      "http://localhost:3000/sitemap/user.xml",
      "http://localhost:3000/sitemap/post.xml",
      "http://localhost:3000/sitemap/about.xml",
    ],
  };
}
