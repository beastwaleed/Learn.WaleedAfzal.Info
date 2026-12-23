import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions",
  description:
    "Terms of use for Learn with Waleed notes, PDFs, and recorded courses, including the personal-use license.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Terms & Conditions
      </h1>
      <p className="text-sm leading-relaxed text-slate-600">
        All digital products, PDFs, and recorded courses are licensed for
        personal educational use only. Redistribution, reselling, or public
        sharing of paid materials is prohibited.
      </p>
    </div>
  );
}
