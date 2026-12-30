import { connectDB } from "@/lib/db";
import { Product, type ProductType } from "@/models/Product";
import { Tutorial } from "@/models/Tutorial";

export interface PublicProductDTO {
  id: string;
  title: string;
  slug: string;
  type: ProductType;
  shortDescription: string;
  fullDescription: string;
  thumbnailUrl?: string;
  hasPreview?: boolean;
  previewPageCount?: number;
  totalPageCount?: number;
  tags: string[];
  price: number;
  isFree: boolean;
  discountedPrice?: number | null;
  currency: string;
  contents: string[];
  featured: boolean;
  seoTitle?: string;
  seoDescription?: string;
}

export interface PublicTutorialDTO {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage?: string;
  tags: string[];
  authorName: string;
  publishedAt?: string | null;
  seoTitle?: string;
  seoDescription?: string;
}

export async function getPublishedProducts(
  types?: ProductType[]
): Promise<PublicProductDTO[]> {
  if (!process.env.MONGODB_URI) return [];
  await connectDB();

  const query: Record<string, unknown> = { status: "published" };
  if (types && types.length > 0) {
    query.type = { $in: types };
  }

  const docs = await Product.find(query)
    .select("title slug type shortDescription fullDescription thumbnailUrl previewPageNumbers pageCount tags price isFree discountedPrice currency contents featured seoTitle seoDescription +previewFileKey")
    .sort({ featured: -1, createdAt: -1 })
    .lean();

  return docs.map((doc) => ({
    id: doc._id.toString(),
    title: doc.title,
    slug: doc.slug,
    type: doc.type,
    shortDescription: doc.shortDescription,
    fullDescription: doc.fullDescription,
    thumbnailUrl: doc.thumbnailUrl,
    hasPreview: Boolean(doc.previewFileKey),
    previewPageCount: (doc.previewPageNumbers ?? []).length,
    totalPageCount: doc.pageCount ?? 0,
    tags: doc.tags ?? [],
    price: doc.price,
    isFree: Boolean(doc.isFree),
    discountedPrice: doc.discountedPrice ?? null,
    currency: doc.currency ?? "PKR",
    contents: doc.contents ?? [],
    featured: Boolean(doc.featured),
    seoTitle: doc.seoTitle,
    seoDescription: doc.seoDescription,
  }));
}

export async function getPublishedProductBySlug(
  slug: string
): Promise<PublicProductDTO | null> {
  if (!process.env.MONGODB_URI) return null;
  await connectDB();

  const doc = await Product.findOne({ slug, status: "published" }).select("title slug type shortDescription fullDescription thumbnailUrl previewPageNumbers pageCount tags price isFree discountedPrice currency contents featured seoTitle seoDescription +previewFileKey").lean();
  if (!doc) return null;

  return {
    id: doc._id.toString(),
    title: doc.title,
    slug: doc.slug,
    type: doc.type,
    shortDescription: doc.shortDescription,
    fullDescription: doc.fullDescription,
    thumbnailUrl: doc.thumbnailUrl,
    hasPreview: Boolean(doc.previewFileKey),
    previewPageCount: (doc.previewPageNumbers ?? []).length,
    totalPageCount: doc.pageCount ?? 0,
    tags: doc.tags ?? [],
    price: doc.price,
    isFree: Boolean(doc.isFree),
    discountedPrice: doc.discountedPrice ?? null,
    currency: doc.currency ?? "PKR",
    contents: doc.contents ?? [],
    featured: Boolean(doc.featured),
    seoTitle: doc.seoTitle,
    seoDescription: doc.seoDescription,
  };
}

export async function getPublishedTutorials(): Promise<PublicTutorialDTO[]> {
  if (!process.env.MONGODB_URI) return [];
  await connectDB();

  const docs = await Tutorial.find({ status: "published" })
    .select("title slug excerpt content featuredImage tags authorName publishedAt seoTitle seoDescription")
    .sort({ publishedAt: -1, createdAt: -1 })
    .lean();

  return docs.map((doc) => ({
    id: doc._id.toString(),
    title: doc.title,
    slug: doc.slug,
    excerpt: doc.excerpt,
    content: doc.content,
    featuredImage: doc.featuredImage,
    tags: doc.tags ?? [],
    authorName: doc.authorName ?? "Waleed Afzal",
    publishedAt: doc.publishedAt ? doc.publishedAt.toISOString() : null,
    seoTitle: doc.seoTitle,
    seoDescription: doc.seoDescription,
  }));
}

export async function getPublishedTutorialBySlug(
  slug: string
): Promise<PublicTutorialDTO | null> {
  if (!process.env.MONGODB_URI) return null;
  await connectDB();

  const doc = await Tutorial.findOne({ slug, status: "published" }).lean();
  if (!doc) return null;

  return {
    id: doc._id.toString(),
    title: doc.title,
    slug: doc.slug,
    excerpt: doc.excerpt,
    content: doc.content,
    featuredImage: doc.featuredImage,
    tags: doc.tags ?? [],
    authorName: doc.authorName ?? "Waleed Afzal",
    publishedAt: doc.publishedAt ? doc.publishedAt.toISOString() : null,
    seoTitle: doc.seoTitle,
    seoDescription: doc.seoDescription,
  };
}
