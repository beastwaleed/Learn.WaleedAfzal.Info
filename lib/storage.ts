import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import crypto from "crypto";
import path from "path";
import fs from "fs/promises";

/**
 * Private file storage abstraction.
 *
 * Works with any S3-compatible provider (Cloudflare R2, Supabase Storage,
 * Backblaze B2, AWS S3, ...). Configure via env vars. If none are set, files
 * are stored on local disk so development still works.
 *
 * Env vars (any of these names work):
 *   Endpoint:  STORAGE_ENDPOINT | S3_ENDPOINT  (or R2_ACCOUNT_ID builds the R2 endpoint)
 *   Region:    STORAGE_REGION | S3_REGION | AWS_REGION   (default: auto)
 *   Access key: STORAGE_ACCESS_KEY_ID | S3_ACCESS_KEY_ID | AWS_ACCESS_KEY_ID | R2_ACCESS_KEY_ID | CLOUDFLARE_R2_ACCESS_KEY_ID
 *   Secret key: STORAGE_SECRET_ACCESS_KEY | S3_SECRET_ACCESS_KEY | AWS_SECRET_ACCESS_KEY | R2_SECRET_ACCESS_KEY | CLOUDFLARE_R2_SECRET_ACCESS_KEY
 *   Bucket:    STORAGE_BUCKET | S3_BUCKET | R2_BUCKET_NAME
 *   Path style: STORAGE_FORCE_PATH_STYLE | S3_FORCE_PATH_STYLE  (default: true)
 */

function env(...names: string[]): string {
  for (const n of names) {
    const v = process.env[n];
    if (v && v.trim()) return v.trim();
  }
  return "";
}

function getEndpoint(): string {
  const explicit = env("STORAGE_ENDPOINT", "S3_ENDPOINT");
  if (explicit) return explicit;
  const accountId = env("R2_ACCOUNT_ID", "CLOUDFLARE_ACCOUNT_ID");
  if (accountId) return `https://${accountId}.r2.cloudflarestorage.com`;
  return "";
}

function getAccessKey(): string {
  return env(
    "STORAGE_ACCESS_KEY_ID",
    "S3_ACCESS_KEY_ID",
    "AWS_ACCESS_KEY_ID",
    "R2_ACCESS_KEY_ID",
    "CLOUDFLARE_R2_ACCESS_KEY_ID"
  );
}

function getSecretKey(): string {
  return env(
    "STORAGE_SECRET_ACCESS_KEY",
    "S3_SECRET_ACCESS_KEY",
    "AWS_SECRET_ACCESS_KEY",
    "R2_SECRET_ACCESS_KEY",
    "CLOUDFLARE_R2_SECRET_ACCESS_KEY"
  );
}

function getBucket(): string {
  return env("STORAGE_BUCKET", "S3_BUCKET", "R2_BUCKET_NAME");
}

function getRegion(): string {
  return env("STORAGE_REGION", "S3_REGION", "AWS_REGION", "AWS_DEFAULT_REGION") || "auto";
}

function forcePathStyle(): boolean {
  const v = env("STORAGE_FORCE_PATH_STYLE", "S3_FORCE_PATH_STYLE");
  if (!v) return true;
  return v.toLowerCase() !== "false";
}

export function isCloudStorageConfigured(): boolean {
  return !!(getEndpoint() && getAccessKey() && getSecretKey() && getBucket());
}

let cachedClient: S3Client | null = null;
function getClient(): S3Client {
  if (cachedClient) return cachedClient;
  cachedClient = new S3Client({
    region: getRegion(),
    endpoint: getEndpoint(),
    forcePathStyle: forcePathStyle(),
    credentials: {
      accessKeyId: getAccessKey(),
      secretAccessKey: getSecretKey(),
    },
  });
  return cachedClient;
}

function localBase(): string {
  return process.env.PRIVATE_STORAGE_PATH || path.join(process.cwd(), "storage", "private");
}

export async function putFile(
  key: string,
  data: Buffer,
  contentType?: string
): Promise<void> {
  const normalized = key.replace(/^\/+/, "");
  if (isCloudStorageConfigured()) {
    await getClient().send(
      new PutObjectCommand({
        Bucket: getBucket(),
        Key: normalized,
        Body: data,
        ContentType: contentType,
      })
    );
    return;
  }
  const base = localBase();
  const fullPath = path.resolve(base, normalized);
  if (!fullPath.startsWith(path.resolve(base))) {
    throw new Error("Invalid storage key");
  }
  await fs.mkdir(path.dirname(fullPath), { recursive: true });
  await fs.writeFile(fullPath, data);
}

export async function getFile(key: string): Promise<Buffer | null> {
  const normalized = key.replace(/^\/+/, "");
  if (isCloudStorageConfigured()) {
    try {
      const res = await getClient().send(
        new GetObjectCommand({ Bucket: getBucket(), Key: normalized })
      );
      const chunks: Buffer[] = [];
      const stream = res.Body as any;
      if (!stream) return null;
      for await (const chunk of stream) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      }
      return Buffer.concat(chunks);
    } catch (err: any) {
      if (err?.name === "NoSuchKey" || err?.$metadata?.httpStatusCode === 404) {
        return null;
      }
      throw err;
    }
  }
  const base = localBase();
  const fullPath = path.resolve(base, normalized);
  if (!fullPath.startsWith(path.resolve(base))) {
    return null;
  }
  try {
    return await fs.readFile(fullPath);
  } catch {
    return null;
  }
}

export async function deleteFile(key: string): Promise<void> {
  const normalized = key.replace(/^\/+/, "");
  if (isCloudStorageConfigured()) {
    try {
      await getClient().send(new DeleteObjectCommand({ Bucket: getBucket(), Key: normalized }));
    } catch {
      // ignore
    }
    return;
  }
  const base = localBase();
  const fullPath = path.resolve(base, normalized);
  if (!fullPath.startsWith(path.resolve(base))) return;
  try {
    await fs.unlink(fullPath);
  } catch {
    // ignore
  }
}

export function makeStorageKey(prefix: string, filename: string): string {
  const ext = path.extname(filename).toLowerCase();
  return `${prefix}/${crypto.randomUUID()}${ext}`;
}
