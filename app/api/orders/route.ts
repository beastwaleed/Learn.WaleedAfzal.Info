import { NextResponse } from "next/server";
import crypto from "crypto";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth-helpers";
import { Product } from "@/models/Product";
import { Order } from "@/models/Order";
import { Entitlement } from "@/models/Entitlement";

const createOrderSchema = z.object({
  productSlug: z.string().trim().min(1),
});

function generateOrderNumber(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randPart = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `ORD-${datePart}-${randPart}`;
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = createOrderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid product" }, { status: 400 });
  }

  await connectDB();
  const product = await Product.findOne({
    slug: parsed.data.productSlug,
    status: "published",
  });

  if (!product) {
    return NextResponse.json(
      { error: "Product not found or unavailable" },
      { status: 404 }
    );
  }

  const isFree = Boolean(product.isFree) || (product.price ?? 0) === 0;

  // Free product: grant access immediately, no payment required
  if (isFree) {
    const existingEntitlement = await Entitlement.findOne({
      customerId: user.id,
      productId: product._id,
    });
    if (existingEntitlement) {
      return NextResponse.json(
        { alreadyOwned: true, order: null },
        { status: 200 }
      );
    }

    const order = await Order.create({
      orderNumber: generateOrderNumber(),
      customerId: user.id,
      items: [
        {
          productId: product._id,
          titleSnapshot: product.title,
          typeSnapshot: product.type,
          quantity: 1,
          unitPriceSnapshot: 0,
        },
      ],
      subtotal: 0,
      discount: 0,
      total: 0,
      currency: product.currency ?? "PKR",
      status: "paid",
      paidAt: new Date(),
    });

    await Entitlement.findOneAndUpdate(
      { customerId: user.id, productId: product._id },
      {
        $setOnInsert: {
          customerId: user.id,
          productId: product._id,
          orderId: order._id,
          grantedAt: new Date(),
          isActive: true,
        },
      },
      { upsert: true, new: true }
    );

    return NextResponse.json(
      {
        order: {
          id: order._id.toString(),
          orderNumber: order.orderNumber,
          total: 0,
          currency: order.currency,
          status: order.status,
        },
        free: true,
      },
      { status: 201 }
    );
  }

  // Always calculate price on the server
  const unitPrice =
    product.discountedPrice !== null &&
    product.discountedPrice !== undefined &&
    product.discountedPrice < product.price
      ? product.discountedPrice
      : product.price;

  const subtotal = product.price;
  const discount = Math.max(0, product.price - unitPrice);
  const total = unitPrice;

  const order = await Order.create({
    orderNumber: generateOrderNumber(),
    customerId: user.id,
    items: [
      {
        productId: product._id,
        titleSnapshot: product.title,
        typeSnapshot: product.type,
        quantity: 1,
        unitPriceSnapshot: unitPrice,
      },
    ],
    subtotal,
    discount,
    total,
    currency: product.currency ?? "PKR",
    status: "awaiting_payment",
  });

  return NextResponse.json(
    {
      order: {
        id: order._id.toString(),
        orderNumber: order.orderNumber,
        total: order.total,
        currency: order.currency,
        status: order.status,
      },
    },
    { status: 201 }
  );
}
