import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { connection } from "next/server";
import {
  getPublishedTutorials,
  type PublicTutorialDTO,
} from "@/lib/services/catalog";
import { guides } from "@/lib/data/guides";
import { Badge } from "@/components/ui/badge";
import { JsonLd } from "@/components/seo/json-ld";
import { absoluteUrl, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Free Tutorials & Guides",
  description:
    "Free programming tutorials and web development guides on HTML, CSS, JavaScript, React, Next.js, and MongoDB. No account or payment needed.",
  path: "/tutorials",
  keywords: [
    "free programming tutorials",
    "JavaScript tutorial",
    "React hooks guide",
    "Next.js App Router guide",
    "MongoDB Mongoose guide",
  ],
});

const tutorialsJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Free Tutorials & Guides",
  description:
    "Free programming guides on HTML, CSS, JavaScript, React, Next.js, and MongoDB.",
  url: absoluteUrl("/tutorials"),
  inLanguage: "en",
  hasPart: guides.map((guide) => ({
    "@type": "LearningResource",
    name: guide.title,
    description: guide.excerpt,
    url: absoluteUrl(`/guides/${guide.slug}`),
    teaches: guide.topic,
    educationalLevel: "Beginner",
    isAccessibleForFree: true,
    inLanguage: "en",
  })),
};

export const instant = false;

export default async function TutorialsPage() {
  await connection();
  let tutorials: PublicTutorialDTO[] = [];
  try {
    tutorials = await getPublishedTutorials();
  } catch {
    tutorials = [];
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <JsonLd data={tutorialsJsonLd} />
      <div className="mb-10 border-b border-ink/10 pb-8">
        <h1 className="text-4xl leading-tight text-ink sm:text-5xl">
          Free tutorials & guides
        </h1>
        <p className="mt-2 max-w-xl text-slate-600">
          Practical guides on HTML, CSS, JavaScript, React, Next.js, Node.js,
          and databases. No account and no payment needed.
        </p>
      </div>

      <section>
        <h2 className="text-3xl leading-tight text-ink">
          Starter guides
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-0 border-t-2 border-ink md:grid-cols-2">
          {guides.map((guide, index) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group flex items-start gap-4 border-b border-ink/15 py-6"
            >
              <span className="mt-1 font-mono text-sm font-semibold text-slate-400 transition-colors group-hover:text-cobalt">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="flex-1">
                <span className="flex flex-wrap items-center gap-2">
                  <Badge variant="primary">{guide.topic}</Badge>
                  <span className="inline-flex items-center gap-1 font-mono text-[0.6875rem] font-semibold uppercase tracking-wider text-slate-500">
                    <Clock className="h-3 w-3" />
                    {guide.readMinutes} min read
                  </span>
                </span>
                <span className="mt-2 block font-display text-2xl leading-snug text-ink transition-colors group-hover:text-cobalt">
                  {guide.title}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-slate-600">
                  {guide.excerpt}
                </span>
              </span>
              <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cobalt" />
            </Link>
          ))}
        </div>
      </section>

      {tutorials.length > 0 && (
        <section className="mt-16">
          <h2 className="text-3xl leading-tight text-ink">More tutorials</h2>
          <div className="mt-6 grid grid-cols-1 border-t-2 border-ink md:grid-cols-2">
            {tutorials.map((post) => (
              <Link
                key={post.id}
                href={`/tutorials/${post.slug}`}
                className="group border-b border-ink/15 py-6 md:pr-8"
              >
                <span className="flex flex-wrap gap-1.5">
                  {post.tags.slice(0, 2).map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </span>
                <span className="mt-2 block font-display text-2xl leading-snug text-ink transition-colors group-hover:text-cobalt">
                  {post.title}
                </span>
                <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-slate-600">
                  {post.excerpt}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
