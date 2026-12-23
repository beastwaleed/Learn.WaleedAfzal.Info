import type { Metadata } from "next";
import { MessageCircle, Mail } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact & Support",
  description:
    "Contact Waleed Afzal for order support, manual payment verification, or questions about notes and courses.",
  path: "/contact",
});

export default function ContactPage() {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent("Hello, I need help with Waleed Afzal Learn.")}`
    : "#";

  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Contact & Support
        </h1>
        <p className="mt-2 text-slate-600">
          Need help with an order, payment verification, or course access?
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <Mail className="mb-2 h-6 w-6 text-indigo-600" />
            <CardTitle>Email Support</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-600">
            Reach us at{" "}
            <span className="font-medium text-slate-900">
              support@learn.waleedafzal.info
            </span>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <MessageCircle className="mb-2 h-6 w-6 text-emerald-600" />
            <CardTitle>WhatsApp Support</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-600">
            {whatsappNumber ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-indigo-600 hover:underline"
              >
                Chat on WhatsApp →
              </a>
            ) : (
              <span>WhatsApp support link can be configured in settings.</span>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
