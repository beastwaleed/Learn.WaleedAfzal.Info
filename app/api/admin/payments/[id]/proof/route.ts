import { NextResponse } from "next/server";
import path from "path";
import { getFile } from "@/lib/storage";
import { getCurrentUser } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import { PaymentSubmission } from "@/models/PaymentSubmission";

const MIME_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
};

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user || (user.role !== "admin" && user.role !== "super_admin")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await params;
  await connectDB();
  const submission = await PaymentSubmission.findById(id).lean();
  if (!submission) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const key = String(submission.proofFileKey).replace(/^\/+/, "");
  if (key.includes("..") || key.startsWith("/")) {
    return NextResponse.json({ error: "Invalid file path" }, { status: 400 });
  }

  try {
    const buffer = await getFile(key);
    if (!buffer) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }
    const ext = path.extname(key).toLowerCase();
    return new Response(buffer as any, {
      headers: {
        "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
        "Content-Disposition": "inline",
        "Cache-Control": "private, no-store",
      },
    });
  } catch {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }
}
