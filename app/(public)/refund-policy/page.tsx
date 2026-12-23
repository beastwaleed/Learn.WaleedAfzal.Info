import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy | Waleed Afzal Learn",
};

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
