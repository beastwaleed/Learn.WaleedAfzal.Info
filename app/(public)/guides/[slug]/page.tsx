import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Lightbulb } from "lucide-react";
import { guides, getGuideBySlug, type GuideBlock } from "@/lib/data/guides";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import {
  AUTHOR_NAME,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  buildMetadata,
  truncate,
} from "@/lib/seo";

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

function guideDescription(guide: (typeof guides)[number]) {
  const firstParagraph = guide.content.find((block) => block.type === "p");
  return truncate(
    firstParagraph && firstParagraph.type === "p"
      ? firstParagraph.text
      : guide.excerpt
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    return { title: "Guide not found", robots: { index: false, follow: false } };
  }

  return buildMetadata({
    title: guide.title,
    description: guideDescription(guide),
    path: `/guides/${guide.slug}`,
    type: "article",
    keywords: [
      guide.topic,
      `${guide.topic} guide`,
      `learn ${guide.topic}`,
      guide.title,
    ],
  });
}

function renderBlock(block: GuideBlock, index: number) {
  switch (block.type) {
    case "p":
      return (
        <p key={index} className="text-[1.0625rem] leading-8 text-slate-700">
          {block.text}
        </p>
      );
    case "h2":
      return (
        <h2
          key={index}
          className="pt-4 text-3xl leading-tight text-ink sm:text-[2rem]"
        >
          {block.text}
        </h2>
      );
    case "list":
      return (
        <ul key={index} className="space-y-3">
          {block.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-[1.0625rem] leading-7 text-slate-700"
            >
              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cobalt" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "code":
      return (
        <div
          key={index}
          className="overflow-hidden border-2 border-ink bg-ink shadow-[6px_6px_0_0_var(--color-amber-300)]"
        >
          <div className="flex items-center justify-between border-b border-paper/15 px-4 py-2">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-red-200" />
              <span className="h-2 w-2 rounded-full bg-amber-300" />
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
            </span>
            <span className="font-mono text-[0.625rem] font-semibold uppercase tracking-wider text-paper/60">
              {block.language}
            </span>
          </div>
          <pre className="overflow-x-auto px-4 py-4 font-mono text-[0.8125rem] leading-relaxed text-paper/90">
            <code>{block.code}</code>
          </pre>
        </div>
      );
    case "tip":
      return (
        <aside
          key={index}
          className="relative border-2 border-ink bg-highlight px-5 py-4 shadow-[5px_5px_0_0_var(--color-ink)]"
        >
          <p className="flex items-center gap-2 font-mono text-[0.6875rem] font-semibold uppercase tracking-wider text-ink">
            <Lightbulb className="h-4 w-4" />
            {block.title}
          </p>
          <p className="mt-1.5 text-[0.9375rem] leading-7 text-ink">
            {block.text}
          </p>
        </aside>
      );
  }
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) notFound();

  const otherGuides = guides.filter((item) => item.slug !== guide.slug);
  const guideUrl = absoluteUrl(`/guides/${guide.slug}`);
  const guideJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Free tutorials",
            item: absoluteUrl("/tutorials"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: guide.title,
            item: guideUrl,
          },
        ],
      },
      {
        "@type": "Article",
        headline: guide.title,
        description: guideDescription(guide),
        articleSection: guide.topic,
        inLanguage: "en",
        isAccessibleForFree: true,
        url: guideUrl,
        mainEntityOfPage: { "@type": "WebPage", "@id": guideUrl },
        image: absoluteUrl("/opengraph-image"),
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
    <div className="bg-paper">
      <JsonLd data={guideJsonLd} />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/tutorials"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 transition-colors hover:text-cobalt"
        >
          <ArrowLeft className="h-4 w-4" />
          All free tutorials
        </Link>

        <header className="mt-6 border-b-2 border-ink pb-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="primary">{guide.topic}</Badge>
            <Badge>Free guide</Badge>
          </div>
          <h1 className="mt-4 text-4xl leading-[1.03] text-ink sm:text-5xl">
            {guide.title}
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-slate-600">
            {guide.excerpt}
          </p>
          <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
            <span>By Waleed Afzal</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {guide.readMinutes} min read
            </span>
          </p>
        </header>

        <article className="mt-8 space-y-6">
          {guide.content.map(renderBlock)}
        </article>

        <div className="mt-12 border-2 border-ink bg-white p-6 shadow-[8px_8px_0_0_var(--color-ink)]">
          <h2 className="text-2xl leading-tight text-ink">
            Want the short notes version?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Get the same topics as clean PDF notes and recorded courses. Read
            them offline and keep them forever.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/notes">
              <Button variant="default">
                Browse notes & PDFs
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/courses">
              <Button variant="outline">Explore courses</Button>
            </Link>
          </div>
        </div>

        <section className="mt-14 border-t-2 border-ink pt-6">
          <h2 className="text-2xl leading-tight text-ink">More free guides</h2>
          <ul className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
            {otherGuides.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/guides/${item.slug}`}
                  className="group flex items-center justify-between gap-4 py-4"
                >
                  <span>
                    <span className="block font-display text-xl leading-snug text-ink transition-colors group-hover:text-cobalt">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block text-sm text-slate-500">
                      {item.excerpt}
                    </span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-cobalt" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
