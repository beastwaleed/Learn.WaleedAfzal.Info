import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Refund Policy",
  description:
    "Refund rules for digital notes, PDFs, and recorded courses, including duplicate payments and technical issues.",
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Refund Policy
      </h1>
      <p className="text-sm leading-relaxed text-slate-600">
        Because digital products (PDFs, notes, and recorded courses) are
        delivered immediately upon payment approval, refunds are generally not
        offered once access has been granted, except in cases of duplicate
        payment or unresolved technical issues.
      </p>
    </div>
  );
}
