import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, CheckCircle2, FileText, Layers } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { absoluteUrl, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Waleed Afzal",
  description:
    "Learn about Waleed Afzal and Learn with Waleed: independent, practical programming education with notes, cheat sheets, and recorded courses.",
  path: "/about",
  keywords: ["Waleed Afzal", "about Learn with Waleed", "web development teacher"],
});

const socials = [
  {
    name: "YouTube",
    href: "https://www.youtube.com/@waleedafzalll",
    description: "Video tutorials and walkthroughs on web development topics.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/waleedafzal.js/",
    description: "Short tips, code snippets, and daily learning updates.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/digiwaleed",
    description: "Professional updates and longer posts about teaching.",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
      </svg>
    ),
  },
];

const offers = [
  {
    href: "/courses",
    title: "Recorded courses",
    description: "Structured modules with recorded lessons. Learn at your own pace with a clear order of topics.",
    icon: BookOpen,
    iconColor: "text-cobalt",
  },
  {
    href: "/notes",
    title: "Notes & PDFs",
    description: "Exam-ready and interview-focused notes you can download and keep forever.",
    icon: FileText,
    iconColor: "text-emerald-700",
  },
  {
    href: "/tutorials",
    title: "Free tutorials",
    description: "In-depth articles on HTML, CSS, JavaScript, React, Next.js, Node.js, and databases.",
    icon: Layers,
    iconColor: "text-amber-700",
  },
];

const values = [
  "Clarity over hype. Explain one idea at a time.",
  "Practice over theory. Show real code, not just words.",
  "Keep it simple. Short lessons, clear order, no filler.",
  "Pay once, keep forever. Your library stays yours.",
];

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Waleed Afzal",
  url: absoluteUrl("/about"),
  image: absoluteUrl("/waleed-headshot.jpg"),
  jobTitle: "Web development instructor",
  description:
    "Independent programming educator focused on practical web development notes, cheat sheets, and recorded courses.",
  sameAs: [
    "https://www.instagram.com/waleedafzal.js/",
    "https://www.youtube.com/@waleedafzalll",
    "https://www.linkedin.com/in/digiwaleed",
  ],
  worksFor: {
    "@type": "Organization",
    name: "Learn with Waleed",
    url: absoluteUrl("/"),
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <JsonLd data={personJsonLd} />

      <section className="grid grid-cols-1 items-center gap-10 border-b border-ink/10 pb-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
            About
          </p>
          <h1 className="max-w-3xl text-[2.75rem] leading-[0.98] tracking-[-0.025em] text-ink sm:text-5xl lg:text-6xl">
            Hi, I am Waleed. I teach{" "}
            <span className="marker italic">web development</span>.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-slate-600">
            I build Learn with Waleed to give developers clear, practical
            material. No filler. No scattered links. Each topic gets a short,
            well-organized resource you can keep.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link href="/courses">
              <button className="inline-flex h-11 items-center gap-2 rounded-sm border-2 border-ink bg-ink px-5 text-sm font-semibold text-paper shadow-[4px_4px_0_0_var(--color-cobalt)] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5">
                Explore courses
                <ArrowRight className="h-4 w-4" />
              </button>
            </Link>
            <Link href="/tutorials">
              <span className="inline-flex h-11 items-center gap-1.5 px-3 text-sm font-semibold text-ink underline decoration-ink/25 decoration-2 underline-offset-4 transition-colors hover:decoration-cobalt hover:text-cobalt">
                Read free tutorials
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-sm">
            <div
              aria-hidden
              className="absolute inset-0 translate-x-4 translate-y-4 rotate-[3deg] border-2 border-ink bg-highlight"
            />
            <div className="relative border-2 border-ink bg-white p-8 shadow-[10px_10px_0_0_var(--color-ink)]">
              <div className="flex items-center gap-4">
                <div className="relative h-24 w-20 shrink-0 overflow-hidden border-2 border-ink">
                  <Image
                    src="/waleed-headshot.jpg"
                    alt="Waleed Afzal"
                    width={717}
                    height={1024}
                    priority
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div>
                  <p className="font-display text-2xl leading-tight text-ink">
                    Waleed Afzal
                  </p>
                  <p className="mt-1 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Instructor · Developer
                  </p>
                </div>
              </div>
              <ul className="mt-6 space-y-2.5">
                {[
                  "Web development notes",
                  "Recorded courses",
                  "Free tutorials and guides",
                ].map((line) => (
                  <li
                    key={line}
                    className="flex items-center gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-cobalt" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              The story
            </p>
            <h2 className="mt-3 text-3xl leading-tight text-ink sm:text-4xl">
              Why I started Learn with Waleed
            </h2>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-slate-600 lg:col-span-8">
            <p>
              I started Learn with Waleed because I wanted one place with clear,
              practical material. Most tutorials are too long or too scattered.
              I wanted notes and courses that get to the point.
            </p>
            <p>
              Each topic gets a short, well-organized resource. You read it,
              practice the code, and move on. No need to jump between ten tabs.
            </p>
            <p>
              Every purchase stays in your personal account library. You can
              learn at your own pace and come back any time.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 py-12">
        <div className="border-b border-ink/10 pb-8">
          <h2 className="text-3xl leading-tight text-ink sm:text-4xl">
            What I make
          </h2>
          <p className="mt-2 max-w-xl text-slate-600">
            Choose the format that fits how you learn.
          </p>
        </div>
        <div className="grid grid-cols-1 divide-y divide-ink/10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {offers.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group px-0 py-7 transition-colors hover:bg-white/70 md:px-7 md:first:pl-0 md:last:pr-0"
              >
                <Icon className={`h-6 w-6 ${item.iconColor}`} />
                <h3 className="mt-4 font-display text-2xl leading-tight text-ink group-hover:text-cobalt">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-ink/20 decoration-2 underline-offset-4 group-hover:decoration-cobalt group-hover:text-cobalt">
                  Browse
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="border-t border-ink/10 py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              Approach
            </p>
            <h2 className="mt-3 text-3xl leading-tight text-ink sm:text-4xl">
              How I teach
            </h2>
          </div>
          <ul className="space-y-4 lg:col-span-8">
            {[
              "Short, focused lessons. One concept per step.",
              "Real code examples you can run and change.",
              "A clear order of topics from basics to advanced.",
              "Resources saved in your account library for life.",
            ].map((line) => (
              <li
                key={line}
                className="flex items-start gap-3 border-b border-ink/10 pb-4 text-base text-slate-700 last:border-b-0"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cobalt" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-ink/10 py-12">
        <div className="border-b border-ink/10 pb-8">
          <h2 className="text-3xl leading-tight text-ink sm:text-4xl">
            What I believe
          </h2>
        </div>
        <ol className="border-t-2 border-ink">
          {values.map((value, index) => (
            <li
              key={value}
              className="grid grid-cols-[2.5rem_1fr] items-start gap-3 border-b border-ink/15 py-5"
            >
              <span className="font-mono text-sm font-semibold text-slate-400">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-xl leading-snug text-ink">
                {value}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-ink/10 py-12">
        <div className="border-b border-ink/10 pb-8">
          <h2 className="text-3xl leading-tight text-ink sm:text-4xl">
            Follow along
          </h2>
          <p className="mt-2 max-w-xl text-slate-600">
            I share tips, tutorials, and updates on these channels.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 border-2 border-ink bg-white p-5 shadow-[4px_4px_0_0_var(--color-ink)] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-ink bg-paper text-ink">
                {social.icon}
              </div>
              <div className="min-w-0">
                <p className="font-display text-xl leading-tight text-ink group-hover:text-cobalt">
                  {social.name}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  {social.description}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-cobalt">
                  Visit
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="border-t border-ink/10 py-12">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border-2 border-ink bg-paper p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl leading-tight text-ink sm:text-3xl">
              Ready to start learning?
            </h2>
            <p className="mt-2 text-slate-600">
              Browse the courses, notes, and free tutorials.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/courses">
              <button className="inline-flex h-11 items-center gap-2 rounded-sm border-2 border-ink bg-ink px-5 text-sm font-semibold text-paper shadow-[4px_4px_0_0_var(--color-cobalt)] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5">
                Explore courses
                <ArrowRight className="h-4 w-4" />
              </button>
            </Link>
            <Link href="/contact">
              <span className="inline-flex h-11 items-center gap-1.5 px-3 text-sm font-semibold text-ink underline decoration-ink/25 decoration-2 underline-offset-4 transition-colors hover:decoration-cobalt hover:text-cobalt">
                Contact me
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
