import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// 定义一个get请求 返回一些 文章列表数据 模拟生成一些文章 （包含标题 文章描述内容 等）
export async function GET() {
  try {
    const articles = await prisma.article.findMany({
      orderBy: { id: "asc" },
      select: {
        id: true,
        title: true,
        description: true,
        content: true,
        published: true,
        authorId: true,
      },
    });

    return NextResponse.json({ articles });
  } catch (error) {
    console.error("GET /api/article error:", error);
    return NextResponse.json({ message: "获取文章失败" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description, content, authorId, published } = body;

    if (!title || !description || !content || !authorId) {
      return NextResponse.json(
        { message: "title、description、content、authorId 为必填项" },
        { status: 400 },
      );
    }

    const article = await prisma.article.create({
      data: {
        title,
        description,
        content,
        authorId: Number(authorId),
        published: published ?? true,
      },
    });

    return NextResponse.json(
      { message: "创建文章成功", article },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST /api/article error:", error);
    return NextResponse.json({ message: "创建文章失败" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const id = request.nextUrl.searchParams.get("id");
    if (!id) {
      return NextResponse.json({ message: "缺少文章 id" }, { status: 400 });
    }

    const body = await request.json();
    const article = await prisma.article.update({
      where: { id: Number(id) },
      data: {
        title: body.title,
        description: body.description,
        content: body.content,
        authorId: body.authorId ? Number(body.authorId) : undefined,
        published: body.published,
      },
    });

    return NextResponse.json({ message: "更新文章成功", article });
  } catch (error) {
    console.error("PUT /api/article error:", error);
    return NextResponse.json({ message: "更新文章失败" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const id = request.nextUrl.searchParams.get("id");
    if (!id) {
      return NextResponse.json({ message: "缺少文章 id" }, { status: 400 });
    }

    await prisma.article.delete({ where: { id: Number(id) } });
    return NextResponse.json({ message: "删除文章成功" });
  } catch (error) {
    console.error("DELETE /api/article error:", error);
    return NextResponse.json({ message: "删除文章失败" }, { status: 500 });
  }
}
