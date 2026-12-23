import mongoose, { Schema, Document, Model } from "mongoose";

export type OrderStatus =
  | "awaiting_payment"
  | "under_review"
  | "paid"
  | "rejected"
  | "expired"
  | "refunded"
  | "cancelled";

export interface IOrderItem {
  productId: mongoose.Types.ObjectId;
  titleSnapshot: string;
  typeSnapshot: string;
  quantity: number;
  unitPriceSnapshot: number;
}

export interface IOrder extends Document {
  orderNumber: string;
  customerId: mongoose.Types.ObjectId;
  items: IOrderItem[];
  subtotal: number;
  discount: number;
  total: number;
  currency: string;
  paymentMethod?: "meezan_bank" | "easypaisa" | "jazzcash";
  status: OrderStatus;
  paidAt?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const OrderItemSchema = new Schema<IOrderItem>(
  {
    productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    titleSnapshot: { type: String, required: true },
    typeSnapshot: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1, default: 1 },
    unitPriceSnapshot: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const OrderSchema = new Schema<IOrder>(
  {
    orderNumber: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    customerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    items: { type: [OrderItemSchema], required: true },
    subtotal: { type: Number, required: true, min: 0 },
    discount: { type: Number, default: 0, min: 0 },
    total: { type: Number, required: true, min: 0 },
    currency: { type: String, default: "PKR" },
    paymentMethod: {
      type: String,
      enum: ["meezan_bank", "easypaisa", "jazzcash"],
    },
    status: {
      type: String,
      enum: [
        "awaiting_payment",
        "under_review",
        "paid",
        "rejected",
        "expired",
        "refunded",
        "cancelled",
      ],
      default: "awaiting_payment",
      index: true,
    },
    paidAt: { type: Date, default: null },
  },
  { timestamps: true }
);

OrderSchema.index({ customerId: 1, createdAt: -1 });

export const Order: Model<IOrder> =
  mongoose.models.Order || mongoose.model<IOrder>("Order", OrderSchema);
