import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is not set");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg(databaseUrl),
});

async function main() {
  await prisma.article.deleteMany();
  await prisma.user.deleteMany();

  const users = await prisma.user.createManyAndReturn({
    data: [
      {
        name: "小花",
        email: "xiaohua@example.com",
        password: "123456",
        image: "https://picsum.photos/seed/xiaohua/400/240",
        description: "前端工程师，热爱设计系统与组件开发。",
      },
      {
        name: "小李",
        email: "xiaoli@example.com",
        password: "123456",
        image: "https://picsum.photos/seed/xiaoli/400/240",
        description: "全栈开发者，关注性能优化与工程化。",
      },
      {
        name: "小明",
        email: "xiaoming@example.com",
        password: "123456",
        image: "https://picsum.photos/seed/xiaoming/400/240",
        description: "后端工程师，擅长数据库设计与API开发。",
      },
    ],
  });

  const [u1, u2, u3] = users;

  await prisma.article.createMany({
    data: [
      {
        title: "Prisma 入门：从 Schema 到 CRUD",
        description: "用一个真实例子快速理解 Prisma 核心流程。",
        content: "本文演示了如何定义模型、执行迁移和完成路由层 CRUD 接入。",
        authorId: u1.id,
      },
      {
        title: "Next.js Route Handler 最佳实践",
        description: "如何设计语义清晰、可维护的 API 路由。",
        content: "在 App Router 下，我们可以用 route.ts 实现 REST 风格接口。",
        authorId: u2.id,
      },
      {
        title: "PostgreSQL 索引实战",
        description: "面向业务查询场景的索引设计思路。",
        content: "通过 userId、createdAt 等高频查询字段做组合优化。",
        authorId: u3.id,
      },
      {
        title: "TypeScript 类型安全 API",
        description: "让接口输入输出更可靠的一些技巧。",
        content: "使用运行时校验与类型推导，减少线上参数错误。",
        authorId: u1.id,
      },
      {
        title: "Docker + Postgres 本地开发指南",
        description: "用容器快速搭建稳定的数据库开发环境。",
        content: "本文介绍了容器启动、端口映射、数据卷和连接串配置。",
        authorId: u2.id,
      },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
