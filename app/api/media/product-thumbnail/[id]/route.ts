import { NextResponse } from "next/server";
import path from "path";
import { connectDB } from "@/lib/db";
import { Product } from "@/models/Product";
import { getFile } from "@/lib/storage";

const MIME_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
};

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await connectDB();
  const product = await Product.findById(id).select("+thumbnailKey").lean();
  if (!product || !product.thumbnailKey) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const key = String(product.thumbnailKey).replace(/^\/+/, "");
  if (key.includes("..") || key.startsWith("/")) {
    return NextResponse.json({ error: "Invalid path" }, { status: 400 });
  }
  try {
    const buffer = await getFile(key);
    if (!buffer) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }
    const ext = path.extname(key).toLowerCase();
    return new Response(buffer as any, {
      status: 200,
      headers: {
        "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
        "Cache-Control": "public, max-age=3600, s-maxage=3600",
      },
    });
  } catch {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }
}
