import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const query = request.nextUrl.searchParams;
    const id = query.get("id");

    if (id) {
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

      return NextResponse.json({ message: "获取用户成功", user });
    }

    const users = await prisma.user.findMany({
      orderBy: { id: "asc" },

      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        description: true,
        createdAt: true,
      },
    });

    return NextResponse.json({ message: "获取所有用户", users });
  } catch (error) {
    console.error("GET /api/user error:", error);
    return NextResponse.json({ message: "获取用户失败" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, password, image, description } = body;

    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "name、email、password 为必填项" },
        { status: 400 },
      );
    }

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password,
        image: image ?? null,
        description: description ?? null,
      },
    });

    return NextResponse.json(
      { message: "创建用户成功", user },
      { status: 201 },
    );
  } catch (error) {
    console.error("POST /api/user error:", error);
    return NextResponse.json({ message: "创建用户失败" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const query = request.nextUrl.searchParams;
    const id = query.get("id");
    if (!id) {
      return NextResponse.json({ message: "缺少用户 id" }, { status: 400 });
    }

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
    console.error("PUT /api/user error:", error);
    return NextResponse.json({ message: "更新用户失败" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const query = request.nextUrl.searchParams;
    const id = query.get("id");
    if (!id) {
      return NextResponse.json({ message: "缺少用户 id" }, { status: 400 });
    }

    await prisma.user.delete({ where: { id: Number(id) } });

    return NextResponse.json({ message: "删除用户成功" });
  } catch (error) {
    console.error("DELETE /api/user error:", error);
    return NextResponse.json({ message: "删除用户失败" }, { status: 500 });
  }
}
