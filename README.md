This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Better Auth 集成说明

项目已集成 Better Auth，包含以下能力：

- 邮箱密码注册
- 邮箱密码登录
- 会话状态保持（Cookie + Session）
- GitHub 第三方登录

### 1. 必填环境变量

请复制 `.env.example` 内容到你的本地环境文件（如 `.env`），并填写你自己的密钥：

```env
BETTER_AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_BETTER_AUTH_URL="http://localhost:3000/api/auth"
BETTER_AUTH_SECRET="replace-with-openssl-rand-base64-32"
GITHUB_CLIENT_ID="replace-with-your-github-client-id"
GITHUB_CLIENT_SECRET="replace-with-your-github-client-secret"
```

`BETTER_AUTH_SECRET` 可通过命令生成：

```bash
openssl rand -base64 32
```

### 2. GitHub OAuth 配置

在 GitHub Developer Settings 创建 OAuth App：

- Homepage URL: `http://localhost:3000`
- Authorization callback URL: `http://localhost:3000/api/auth/callback/github`

### 3. 数据库迁移

项目已经添加 Better Auth 所需数据表模型：

- `AuthUser`
- `AuthSession`
- `AuthAccount`
- `AuthVerification`

如你在新环境首次启动，请执行迁移与生成：

```bash
npm run db:generate
```

### 4. 主要接入文件

- 服务端配置: `src/lib/auth.ts`
- 客户端调用: `src/lib/auth-client.ts`
- Auth Route: `src/app/api/auth/[...all]/route.ts`
- 登录注册页面: `src/app/(modal)/auth/[model]/auth-content.tsx`
