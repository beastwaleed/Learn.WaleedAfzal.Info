import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedTutorialBySlug } from "@/lib/services/catalog";
import { Badge } from "@/components/ui/badge";
import { JsonLd } from "@/components/seo/json-ld";
import {
  AUTHOR_NAME,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  buildMetadata,
  truncate,
} from "@/lib/seo";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tutorial = await getPublishedTutorialBySlug(slug).catch(() => null);

  if (!tutorial) {
    return {
      title: "Tutorial not found",
      robots: { index: false, follow: false },
    };
  }

  return buildMetadata({
    title: tutorial.seoTitle?.trim() || tutorial.title,
    description:
      tutorial.seoDescription?.trim() ||
      tutorial.excerpt ||
      truncate(tutorial.content, 158),
    path: `/tutorials/${tutorial.slug}`,
    type: "article",
    publishedTime: tutorial.publishedAt,
    modifiedTime: tutorial.publishedAt,
    keywords: tutorial.tags,
  });
}

export default async function TutorialDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tutorial = await getPublishedTutorialBySlug(slug);

  if (!tutorial) {
    notFound();
  }

  const tutorialUrl = absoluteUrl(`/tutorials/${tutorial.slug}`);
  const tutorialJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Free tutorials",
            item: absoluteUrl("/tutorials"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: tutorial.title,
            item: tutorialUrl,
          },
        ],
      },
      {
        "@type": "Article",
        headline: tutorial.title,
        description: tutorial.excerpt,
        url: tutorialUrl,
        mainEntityOfPage: { "@type": "WebPage", "@id": tutorialUrl },
        image: tutorial.featuredImage
          ? absoluteUrl(tutorial.featuredImage)
          : absoluteUrl("/opengraph-image"),
        inLanguage: "en",
        isAccessibleForFree: true,
        keywords: tutorial.tags.join(", "),
        ...(tutorial.publishedAt
          ? { datePublished: tutorial.publishedAt }
          : {}),
        author: { "@type": "Person", name: AUTHOR_NAME, url: SITE_URL },
        publisher: {
          "@type": "Organization",
          name: SITE_NAME,
          logo: { "@type": "ImageObject", url: absoluteUrl("/logo.png") },
        },
      },
    ],
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <JsonLd data={tutorialJsonLd} />
      <div className="mb-8 space-y-4">
        <div className="flex flex-wrap gap-2">
          {tutorial.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
        <h1 className="text-4xl leading-[1.05] text-slate-900 sm:text-5xl">
          {tutorial.title}
        </h1>
        <p className="text-sm text-slate-500">By {tutorial.authorName}</p>
      </div>

      <div className="whitespace-pre-line border-t border-ink/10 pt-8 text-[1.0625rem] leading-8 text-slate-700">
        {tutorial.content}
      </div>
    </article>
  );
}
