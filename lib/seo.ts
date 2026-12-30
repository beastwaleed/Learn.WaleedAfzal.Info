import type { Metadata } from "next";

const rawSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.NEXT_PUBLIC_APP_URL ||
  "https://learn.waleedafzal.info"
).trim();

// Accept a bare domain (for example "learn.waleedafzal.info") and add https.
const withProtocol = /^https?:\/\//i.test(rawSiteUrl)
  ? rawSiteUrl
  : `https://${rawSiteUrl}`;

export const SITE_URL = withProtocol.replace(/\/+$/, "");
export const SITE_NAME = "Learn with Waleed";
export const AUTHOR_NAME = "Waleed Afzal";
export const SITE_LOCALE = "en_US";

export const SITE_TITLE =
  "Learn with Waleed — Programming notes, courses & free tutorials";

export const SITE_DESCRIPTION =
  "Concise programming notes, interview-ready cheat sheets, recorded web development courses, and free tutorials by Waleed Afzal.";

export const DEFAULT_KEYWORDS = [
  "Learn with Waleed",
  "Waleed Afzal",
  "programming notes",
  "web development notes",
  "JavaScript notes",
  "React notes",
  "Next.js guide",
  "HTML CSS tutorial",
  "MongoDB Mongoose",
  "programming cheat sheets",
  "recorded programming courses",
  "free coding guides",
];

export const OG_IMAGE_PATH = "/opengraph-image";
export const OG_IMAGE = {
  url: OG_IMAGE_PATH,
  width: 1200,
  height: 630,
  alt: "Learn with Waleed — programming notes, courses and free tutorials",
};

const BRAND_PATTERN = /learn with waleed|waleed afzal learn/i;

export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function truncate(text: string, maxLength = 158): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLength) return clean;
  const cut = clean.slice(0, maxLength - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : cut.length)}…`;
}

export interface PageSeoInput {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  type?: "website" | "article";
  noIndex?: boolean;
  publishedTime?: string | null;
  modifiedTime?: string | null;
}

export function buildMetadata(input: PageSeoInput): Metadata {
  const hasBrand = BRAND_PATTERN.test(input.title);
  const fullTitle = hasBrand ? input.title : `${input.title} | ${SITE_NAME}`;
  const url = absoluteUrl(input.path ?? "/");
  const image = { ...OG_IMAGE, url: absoluteUrl(OG_IMAGE_PATH) };
  const isArticle = input.type === "article";

  return {
    title: hasBrand ? { absolute: input.title } : input.title,
    description: input.description,
    keywords: Array.from(
      new Set([...DEFAULT_KEYWORDS, ...(input.keywords ?? [])])
    ),
    alternates: input.path ? { canonical: input.path } : undefined,
    robots: input.noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      type: input.type ?? "website",
      url,
      siteName: SITE_NAME,
      title: fullTitle,
      description: input.description,
      locale: SITE_LOCALE,
      images: [image],
      ...(isArticle
        ? {
            authors: [AUTHOR_NAME],
            publishedTime: input.publishedTime ?? undefined,
            modifiedTime: input.modifiedTime ?? undefined,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: input.description,
      images: [image.url],
    },
  };
}
