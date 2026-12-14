import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const user = await prisma.user.findUnique({
      where: { id: Number(id) },
      include: {
        articles: {
          select: {
            id: true,
            title: true,
            description: true,
            content: true,
          },
          orderBy: { id: "asc" },
        },
      },
    });

    if (!user) {
      return NextResponse.json({ message: "用户不存在" }, { status: 404 });
    }

    return NextResponse.json({ message: "获取用户详情成功", user });
  } catch (error) {
    console.error("GET /api/user/[id] error:", error);
    return NextResponse.json({ message: "获取用户详情失败" }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const user = await prisma.user.update({
      where: { id: Number(id) },
      data: {
        name: body.name,
        email: body.email,
        password: body.password,
        image: body.image,
        description: body.description,
      },
    });

    return NextResponse.json({ message: "更新用户成功", user });
  } catch (error) {
    console.error("PUT /api/user/[id] error:", error);
    return NextResponse.json({ message: "更新用户失败" }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    await prisma.user.delete({ where: { id: Number(id) } });

    return NextResponse.json({ message: "删除用户成功" });
  } catch (error) {
    console.error("DELETE /api/user/[id] error:", error);
    return NextResponse.json({ message: "删除用户失败" }, { status: 500 });
  }
}
