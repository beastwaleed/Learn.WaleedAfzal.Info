import { NextResponse } from "next/server";
import path from "path";
import fs from "fs/promises";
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

  const baseStorage =
    process.env.PRIVATE_STORAGE_PATH ||
    path.join(process.cwd(), "storage", "private");
  const safePath = path.resolve(baseStorage, product.privateFileKey);

  // Prevent path traversal outside private storage
  if (!safePath.startsWith(path.resolve(baseStorage))) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const fileBuffer = await fs.readFile(safePath);
    const filename = `${product.slug}.pdf`;
    return new NextResponse(fileBuffer, {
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
