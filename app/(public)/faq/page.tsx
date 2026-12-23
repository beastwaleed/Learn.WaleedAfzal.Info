import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers about manual payments, Meezan Bank, Easypaisa, JazzCash, and how to get access to notes and courses.",
  path: "/faq",
});

const faqs = [
  {
    q: "How do manual payments work?",
    a: "Select a product, create an account, and choose Meezan Bank, Easypaisa, or JazzCash at checkout. Transfer the exact amount, upload your payment proof, and an admin will verify the deposit before granting access.",
  },
  {
    q: "When do I get access after submitting payment proof?",
    a: "Access is granted in your account library as soon as an administrator verifies that the funds have arrived in the bank or wallet account.",
  },
  {
    q: "Are international cards supported?",
    a: "Not yet. Currently only manual transfers to Meezan Bank, Easypaisa, and JazzCash in PKR are supported.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <JsonLd data={faqJsonLd} />
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Frequently Asked Questions
      </h1>
      <div className="space-y-6">
        {faqs.map((item) => (
          <div
            key={item.q}
            className="rounded-xl border border-slate-200 bg-white p-6"
          >
            <h2 className="text-base font-semibold text-slate-900">{item.q}</h2>
            <p className="mt-2 text-sm text-slate-600">{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
