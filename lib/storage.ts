import { S3Client, PutObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3";
import path from "path";
import fs from "fs/promises";

/**
 * Private file storage abstraction.
 *
 * When Cloudflare R2 env vars are set, files are stored in an R2 bucket
 * (S3-compatible, free tier with no egress fees). Otherwise we fall back to
 * the local private directory so development still works.
 *
 * R2 env vars (either naming works):
 *   R2_ACCOUNT_ID / CLOUDFLARE_ACCOUNT_ID
 *   R2_ACCESS_KEY_ID / CLOUDFLARE_R2_ACCESS_KEY_ID
 *   R2_SECRET_ACCESS_KEY / CLOUDFLARE_R2_SECRET_ACCESS_KEY
 *   R2_BUCKET_NAME
 */

function env(...names: string[]): string {
  for (const n of names) {
    const v = process.env[n];
    if (v && v.trim()) return v.trim();
  }
  return "";
}

export function isCloudStorageConfigured(): boolean {
  return !!(
    env("R2_ACCOUNT_ID", "CLOUDFLARE_ACCOUNT_ID") &&
    env("R2_ACCESS_KEY_ID", "CLOUDFLARE_R2_ACCESS_KEY_ID") &&
    env("R2_SECRET_ACCESS_KEY", "CLOUDFLARE_R2_SECRET_ACCESS_KEY") &&
    env("R2_BUCKET_NAME")
  );
}

let cachedClient: S3Client | null = null;
function getClient(): S3Client {
  if (cachedClient) return cachedClient;
  const accountId = env("R2_ACCOUNT_ID", "CLOUDFLARE_ACCOUNT_ID");
  cachedClient = new S3Client({
    region: "auto",
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: env("R2_ACCESS_KEY_ID", "CLOUDFLARE_R2_ACCESS_KEY_ID"),
      secretAccessKey: env("R2_SECRET_ACCESS_KEY", "CLOUDFLARE_R2_SECRET_ACCESS_KEY"),
    },
  });
  return cachedClient;
}

function getBucket(): string {
  return env("R2_BUCKET_NAME");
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
