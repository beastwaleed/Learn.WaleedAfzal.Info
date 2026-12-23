import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth-helpers";
import { Tutorial } from "@/models/Tutorial";
import { AuditLog } from "@/models/AuditLog";

const tutorialSchema = z.object({
  title: z.string().trim().min(3).max(180),
  slug: z.string().trim().min(2).max(180),
  excerpt: z.string().trim().min(10).max(320),
  content: z.string().trim().min(20),
  status: z.enum(["draft", "published"]).default("draft"),
  tags: z.array(z.string()).default([]),
});

export async function GET() {
  const user = await getCurrentUser();
  if (!user || (user.role !== "admin" && user.role !== "super_admin")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  await connectDB();
  const tutorials = await Tutorial.find().sort({ createdAt: -1 }).lean();
  return NextResponse.json({ tutorials });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user || (user.role !== "admin" && user.role !== "super_admin")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const parsed = tutorialSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid tutorial data" },
      { status: 400 }
    );
  }

  await connectDB();
  const tutorial = await Tutorial.create({
    ...parsed.data,
    publishedAt: parsed.data.status === "published" ? new Date() : null,
  });

  await AuditLog.create({
    actorId: user.id,
    actorRole: user.role,
    action: "tutorial.create",
    targetType: "Tutorial",
    targetId: tutorial._id.toString(),
    metadata: { title: tutorial.title, slug: tutorial.slug },
  });

  return NextResponse.json({ tutorial }, { status: 201 });
}
