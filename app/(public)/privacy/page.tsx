import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How Learn with Waleed collects, stores, and protects your account details and manual payment proofs.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Privacy Policy
      </h1>
      <p className="text-sm leading-relaxed text-slate-600">
        We collect only the information required to manage your account,
        verify manual payments, and deliver purchased learning materials.
        Payment proofs are stored privately and never shared publicly.
      </p>
    </div>
  );
}
