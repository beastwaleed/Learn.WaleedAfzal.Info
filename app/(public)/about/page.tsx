import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Waleed Afzal",
  description:
    "Learn about Waleed Afzal and Learn with Waleed: independent, practical programming education with notes, cheat sheets, and recorded courses.",
  path: "/about",
  keywords: ["Waleed Afzal", "about Learn with Waleed"],
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        About Waleed Afzal Learn
      </h1>
      <p className="text-base leading-relaxed text-slate-600">
        Waleed Afzal Learn is an independent educational platform focused on
        practical web development, programming notes, cheat sheets, and
        structured recorded courses.
      </p>
      <p className="text-base leading-relaxed text-slate-600">
        Every paid resource is organized into your personal account library so
        you can learn at your own pace without scattered links or clutter.
      </p>
    </div>
  );
}
