import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "app/api/auth/[...nextauth]/route";
import prisma from "app/lib/prisma";

export async function POST(
  _req: Request,
  { params }: { params: { lessonId: string } }
) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const lesson = await prisma.lesson.findUnique({
    where: { id: params.lessonId },
    include: { course: true },
  });

  if (!lesson) {
    return NextResponse.json({ ok: false, error: "Lesson not found" }, { status: 404 });
  }

  const entitlement = await prisma.entitlement.findUnique({
    where: {
      userId_productId: {
        userId: session.user.id,
        productId: lesson.course.productId,
      },
    },
  });

  if (!entitlement) {
    return NextResponse.json({ ok: false, error: "Forbidden" }, { status: 403 });
  }

  const completion = await prisma.lessonCompletion.upsert({
    where: {
      userId_lessonId: {
        userId: session.user.id,
        lessonId: lesson.id,
      },
    },
    update: {},
    create: {
      userId: session.user.id,
      lessonId: lesson.id,
    },
  });

  return NextResponse.json({ ok: true, data: completion });
}
