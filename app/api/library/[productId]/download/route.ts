import { NextResponse } from "next/server";
import { getFile } from "@/lib/storage";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth-helpers";
import { Entitlement } from "@/models/Entitlement";
import { Product } from "@/models/Product";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ productId: string }> }
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { productId } = await params;
  await connectDB();

  const entitlement = await Entitlement.findOne({
    customerId: user.id,
    productId,
    isActive: true,
  });

  if (!entitlement) {
    return NextResponse.json(
      { error: "You do not have access to this resource" },
      { status: 403 }
    );
  }

  const product = await Product.findById(productId).select("+privateFileKey");
  if (!product || !product.privateFileKey) {
    return NextResponse.json(
      { error: "File not available" },
      { status: 404 }
    );
  }

  // Prevent path traversal / unsafe keys
  const key = String(product.privateFileKey).replace(/^\/+/, "");
  if (key.includes("..") || key.startsWith("/")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const fileBuffer = await getFile(key);
    if (!fileBuffer) {
      return NextResponse.json(
        { error: "File could not be read" },
        { status: 404 }
      );
    }
    const filename = `${product.slug}.pdf`;
    return new NextResponse(fileBuffer as any, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "File could not be read" },
      { status: 404 }
    );
  }
}
