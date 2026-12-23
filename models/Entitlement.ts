import mongoose, { Schema, Document, Model } from "mongoose";

export interface IEntitlement extends Document {
  customerId: mongoose.Types.ObjectId;
  productId: mongoose.Types.ObjectId;
  orderId: mongoose.Types.ObjectId;
  grantedAt: Date;
  isActive: boolean;
}

const EntitlementSchema = new Schema<IEntitlement>(
  {
    customerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    productId: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
      index: true,
    },
    orderId: {
      type: Schema.Types.ObjectId,
      ref: "Order",
      required: true,
    },
    grantedAt: { type: Date, default: Date.now },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Prevent duplicate entitlements for the same customer + product
EntitlementSchema.index({ customerId: 1, productId: 1 }, { unique: true });

export const Entitlement: Model<IEntitlement> =
  mongoose.models.Entitlement ||
  mongoose.model<IEntitlement>("Entitlement", EntitlementSchema);
