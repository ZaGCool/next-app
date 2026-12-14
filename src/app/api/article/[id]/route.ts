import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const article = await prisma.article.findUnique({
      where: { id: Number(id) },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    if (!article) {
      return NextResponse.json({ message: "文章不存在" }, { status: 404 });
    }

    return NextResponse.json({ message: "获取文章详情成功", article });
  } catch (error) {
    console.error("GET /api/article/[id] error:", error);
    return NextResponse.json({ message: "获取文章详情失败" }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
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
    console.error("PUT /api/article/[id] error:", error);
    return NextResponse.json({ message: "更新文章失败" }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    await prisma.article.delete({ where: { id: Number(id) } });

    return NextResponse.json({ message: "删除文章成功" });
  } catch (error) {
    console.error("DELETE /api/article/[id] error:", error);
    return NextResponse.json({ message: "删除文章失败" }, { status: 500 });
  }
}
