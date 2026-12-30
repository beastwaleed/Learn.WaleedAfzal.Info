import mongoose, { Schema, Document, Model } from "mongoose";

export type ProductType = "notes" | "course" | "resource" | "bundle";
export type ProductStatus = "draft" | "published" | "archived";

export interface IProduct extends Document {
  title: string;
  slug: string;
  type: ProductType;
  shortDescription: string;
  fullDescription: string;
  thumbnailUrl?: string;
  thumbnailKey?: string; // private storage key for thumbnail image (served publicly)
  previewPageNumbers: number[];
  previewFileKey?: string; // private storage key for preview PDF (subset of pages, served publicly)
  pageCount?: number; // total number of pages in the paid PDF (for "3/X pages" display)
  category?: mongoose.Types.ObjectId;
  tags: string[];
  price: number; // integer minor units or whole PKR
  isFree: boolean;
  discountedPrice?: number | null;
  currency: string;
  previews: string[];
  contents: string[];
  bundleItems: mongoose.Types.ObjectId[];
  privateFileKey?: string; // private storage key for paid PDF/resource
  status: ProductStatus;
  featured: boolean;
  seoTitle?: string;
  seoDescription?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    type: {
      type: String,
      enum: ["notes", "course", "resource", "bundle"],
      required: true,
      index: true,
    },
    shortDescription: {
      type: String,
      required: true,
      trim: true,
      maxlength: 300,
    },
    fullDescription: { type: String, required: true },
    thumbnailUrl: { type: String, default: "" },
    thumbnailKey: { type: String, default: "", select: false },
    previewPageNumbers: { type: [Number], default: [] },
    previewFileKey: { type: String, default: "", select: false },
    pageCount: { type: Number, default: 0 },
    category: { type: Schema.Types.ObjectId, ref: "Category", index: true },
    tags: { type: [String], default: [] },
    price: { type: Number, required: true, min: 0 },
    isFree: { type: Boolean, default: false, index: true },
    discountedPrice: { type: Number, default: null, min: 0 },
    currency: { type: String, default: "PKR" },
    previews: { type: [String], default: [] },
    contents: { type: [String], default: [] },
    bundleItems: [{ type: Schema.Types.ObjectId, ref: "Product" }],
    privateFileKey: { type: String, select: false },
    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft",
      index: true,
    },
    featured: { type: Boolean, default: false, index: true },
    seoTitle: { type: String, maxlength: 160 },
    seoDescription: { type: String, maxlength: 320 },
  },
  { timestamps: true }
);

ProductSchema.index({ status: 1, type: 1, featured: -1 });

export const Product: Model<IProduct> =
  mongoose.models.Product || mongoose.model<IProduct>("Product", ProductSchema);
