import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  FileText,
  Layers,
  Lock,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/catalog/ProductCard";
import { guides } from "@/lib/data/guides";
import {
  getPublishedProducts,
  type PublicProductDTO,
} from "@/lib/services/catalog";
import {
  SITE_DESCRIPTION,
  SITE_TITLE,
  buildMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  path: "/",
  keywords: [
    "programming notes PDF",
    "recorded web development courses",
    "free JavaScript guide",
  ],
});

const notePoints = [
  "Call stack, task queue, and microtasks",
  "Why await pauses one function only",
  "Three interview questions to expect",
];

const resourceTypes = [
  {
    href: "/courses",
    title: "Recorded courses",
    description:
      "Structured modules with recorded lessons. Learn at your own pace with a clear order of topics.",
    linkLabel: "Browse courses",
    icon: BookOpen,
    iconColor: "text-cobalt",
  },
  {
    href: "/notes",
    title: "Notes & PDFs",
    description:
      "Exam-ready and interview-focused notes you can download and keep forever.",
    linkLabel: "Browse notes",
    icon: FileText,
    iconColor: "text-emerald-700",
  },
  {
    href: "/tutorials",
    title: "Free tutorials",
    description:
      "In-depth articles on HTML, CSS, JavaScript, React, Next.js, Node.js, and databases.",
    linkLabel: "Read tutorials",
    icon: Layers,
    iconColor: "text-amber-700",
  },
];

const freeResources = guides.map((guide) => ({
  title: guide.title,
  meta: guide.excerpt,
  tag: guide.tag,
  href: `/guides/${guide.slug}`,
}));

export const instant = false;

export default async function HomePage() {
  await connection();
  let freeProducts: PublicProductDTO[] = [];
  try {
    const products = await getPublishedProducts();
    freeProducts = products.filter(
      (product) =>
        product.isFree ||
        product.price === 0 ||
        product.discountedPrice === 0
    );
  } catch {
    freeProducts = [];
  }

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <Suspense
        fallback={<div className="h-[72px] border-b border-ink/10 bg-paper" />}
      >
        <Navbar />
      </Suspense>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-ink/10 bg-paper">
          <div
            aria-hidden
            className="paper-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
          />
          <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
            <div className="space-y-7 lg:col-span-7">
              <p className="text-sm font-medium text-slate-600">
                Notes, courses, and free tutorials by Waleed Afzal
              </p>

              <h1 className="max-w-3xl text-[2.75rem] leading-[0.98] tracking-[-0.025em] text-ink sm:text-6xl lg:text-[4.5rem]">
                Web development, explained with{" "}
                <span className="marker italic">clarity</span>.
              </h1>

              <p className="max-w-xl text-lg leading-relaxed text-slate-600">
                Skip scattered tutorials. Get concise PDF notes,
                interview-ready cheat sheets, and step-by-step recorded
                courses, all kept in one personal library.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link href="/courses">
                  <Button variant="default" size="lg">
                    Explore courses
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/notes">
                  <Button variant="outline" size="lg">
                    Browse notes & PDFs
                  </Button>
                </Link>
                <Link
                  href="/tutorials"
                  className="inline-flex h-12 items-center gap-1.5 px-3 text-sm font-semibold text-ink underline decoration-ink/25 decoration-2 underline-offset-4 transition-colors hover:decoration-cobalt hover:text-cobalt"
                >
                  Free tutorials
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-slate-600">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Meezan Bank, Easypaisa & JazzCash
                </span>
                <span className="flex items-center gap-2">
                  <Lock className="h-4 w-4 text-cobalt" />
                  Private account library
                </span>
              </div>
            </div>

            {/* Notes page preview */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md py-4 pr-2 sm:mr-0">
                {/* Highlighter sheet behind the page */}
                <div
                  aria-hidden
                  className="absolute inset-0 translate-x-4 translate-y-4 rotate-[2.5deg] border-2 border-ink bg-amber-300"
                />

                {/* Main notes page */}
                <div className="relative border-2 border-ink bg-white shadow-[10px_10px_0_0_var(--color-ink)]">
                  {/* Bookmark ribbon */}
                  <div
                    aria-hidden
                    className="absolute right-9 top-0 h-14 w-5 bg-cobalt"
                    style={{
                      clipPath:
                        "polygon(0 0, 100% 0, 100% 100%, 50% 76%, 0 100%)",
                    }}
                  />

                  <div className="border-b-2 border-ink px-6 pb-5 pt-6 pr-20">
                    <p className="font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-slate-500">
                      PDF notes · JavaScript
                    </p>
                    <h2 className="mt-2 text-3xl leading-[1.05] text-ink sm:text-[2.125rem]">
                      The event loop,{" "}
                      <span className="marker italic">finally</span> clear.
                    </h2>
                  </div>

                  {/* Code window */}
                  <div className="border-b-2 border-ink bg-ink px-6 py-4">
                    <div className="mb-3 flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-red-200" />
                      <span className="h-2 w-2 rounded-full bg-amber-300" />
                      <span className="h-2 w-2 rounded-full bg-emerald-300" />
                      <span className="ml-auto font-mono text-[0.625rem] text-slate-400">
                        async-demo.js
                      </span>
                    </div>
                    <pre className="overflow-hidden font-mono text-[0.8125rem] leading-relaxed text-paper/90">
                      <code>
                        <span className="text-amber-300">async function</span>{" "}
                        <span className="text-indigo-300">loadNotes</span>(){" "}
                        {"{"}
                        {"\n"}  <span className="text-amber-300">const</span>{" "}
                        res = <span className="text-amber-300">await</span>{" "}
                        fetch(url);
                        {"\n"}  <span className="text-amber-300">return</span>{" "}
                        res.json();
                        {"\n"}
                        {"}"}
                      </code>
                    </pre>
                  </div>

                  {/* Notes checklist */}
                  <ul className="space-y-2.5 px-6 py-5">
                    {notePoints.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2.5 text-sm leading-snug text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" />
                        {line}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between border-t-2 border-ink px-6 py-3">
                    <span className="font-mono text-[0.6875rem] font-semibold uppercase tracking-wider text-slate-500">
                      84 pages · PDF
                    </span>
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-ink">
                      Instant download
                      <ArrowUpRight className="h-4 w-4 text-cobalt" />
                    </span>
                  </div>
                </div>

                {/* Sticky note */}
                <div className="absolute -bottom-6 -left-3 w-48 -rotate-3 border-2 border-ink bg-highlight px-4 pb-3 pt-5 shadow-[5px_5px_0_0_var(--color-ink)] sm:-left-6 sm:w-56">
                  <span
                    aria-hidden
                    className="absolute -top-2.5 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-ink bg-red-600"
                  />
                  <p className="font-display text-lg leading-tight text-ink">
                    “Read the notes first. The code makes sense after.”
                  </p>
                  <p className="mt-1.5 font-mono text-[0.625rem] font-semibold uppercase tracking-wider text-ink/70">
                    — Waleed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Resource types */}
        <section className="bg-paper py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="border-b border-ink/10 pb-12">
              <h2 className="max-w-2xl text-4xl leading-tight text-ink sm:text-5xl">
                Everything you need to level up
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
                Choose between self-paced courses, concise PDFs, or free
                tutorials.
              </p>
            </div>

            <div className="grid grid-cols-1 divide-y divide-ink/10 md:grid-cols-3 md:divide-x md:divide-y-0">
              {resourceTypes.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group px-0 py-7 transition-colors hover:bg-white/70 md:px-7 md:first:pl-0 md:last:pr-0"
                  >
                    <Icon className={`h-6 w-6 ${item.iconColor}`} />
                    <h3 className="mt-4 font-display text-3xl leading-tight text-ink group-hover:text-cobalt">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-ink/20 decoration-2 underline-offset-4 group-hover:decoration-cobalt group-hover:text-cobalt">
                      {item.linkLabel}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Free products */}
        {freeProducts.length > 0 && (
          <section className="border-t border-ink/10 bg-paper py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/10 pb-8">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Free downloads
                  </p>
                  <h2 className="mt-2 text-4xl leading-tight text-ink sm:text-5xl">
                    Free resources
                  </h2>
                  <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
                    Cheat sheets and notes you can add to your library for
                    free. No payment needed.
                  </p>
                </div>
                <Link
                  href="/resources"
                  className="inline-flex items-center gap-1.5 pb-1 text-sm font-semibold text-ink underline decoration-ink/25 decoration-2 underline-offset-4 transition-colors hover:decoration-cobalt hover:text-cobalt"
                >
                  Browse all resources
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {freeProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Free resources */}
        <section className="relative overflow-hidden border-y border-ink/10 bg-white py-16 sm:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-amber-200/40 blur-3xl"
          />
          <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2 border-2 border-ink bg-amber-200 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-ink shadow-[3px_3px_0_0_var(--color-ink)]">
                Web and AI guides and tutorials
              </p>
              <h2 className="mt-5 text-4xl leading-tight text-ink sm:text-5xl">
                Read once, learn <span className="marker italic">forever</span>.
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
                These guides are open to everyone. No account, no payment.
                Read them to see how Waleed explains topics before you buy a
                course or notes pack.
              </p>
              <Link href="/tutorials" className="inline-block">
                <Button variant="outline" size="lg" className="mt-7">
                  See all free tutorials
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            <ol className="border-t-2 border-ink lg:col-span-7">
              {freeResources.map((item, index) => (
                <li key={item.title} className="border-b border-ink/15">
                  <Link
                    href={item.href}
                    className="group grid grid-cols-[2.5rem_1fr_auto] items-start gap-3 py-5 transition-colors hover:bg-paper"
                  >
                    <span className="font-mono text-sm font-semibold text-slate-400 transition-colors group-hover:text-cobalt">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="block font-display text-2xl leading-snug text-ink transition-colors group-hover:text-cobalt">
                        {item.title}
                      </span>
                      <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-slate-600">
                        {item.meta}
                      </span>
                    </span>
                    <span className="mt-1 flex items-center gap-2">
                      <Badge variant="default">{item.tag}</Badge>
                      <ArrowUpRight className="h-4 w-4 text-slate-400 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cobalt" />
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
