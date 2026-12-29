"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function CheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const productSlug = searchParams.get("product") ?? "";

  const [order, setOrder] = useState<{
    id: string;
    orderNumber: string;
    total: number;
    currency: string;
  } | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<
    "meezan_bank" | "easypaisa" | "jazzcash"
  >("meezan_bank");
  const [paymentMethods, setPaymentMethods] = useState<
    {
      id: "meezan_bank" | "easypaisa" | "jazzcash";
      label: string;
      bankOrWalletName: string;
      accountHolderName: string;
      accountNumber: string;
      iban?: string;
      instructions: string;
    }[]
  >([]);
  const [senderName, setSenderName] = useState("");
  const [transactionRef, setTransactionRef] = useState("");
  const [amountTransferred, setAmountTransferred] = useState("");
  const [transferDate, setTransferDate] = useState("");
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [statusMsg, setStatusMsg] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!productSlug) return;
    let active = true;
    (async () => {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productSlug }),
      });
      if (res.status === 401) {
        router.push(`/login?callbackUrl=/checkout?product=${productSlug}`);
        return;
      }
      const data = await res.json();
      if (active && res.ok) {
        if (data.alreadyOwned) {
          setStatusMsg(
            "You already have access to this item. Open your library or courses to use it."
          );
          return;
        }
        if (data.free) {
          setStatusMsg(
            "Access granted. The item is now available in your account."
          );
          return;
        }
        setOrder(data.order);
        setAmountTransferred(String(data.order.total));
      } else if (active) {
        setError(data.error ?? "Unable to create order.");
      }
    })();
    return () => {
      active = false;
    };
  }, [productSlug, router]);

  useEffect(() => {
    let active = true;
    (async () => {
      const res = await fetch("/api/settings/payments");
      const data = await res.json();
      if (active && res.ok && Array.isArray(data.paymentMethods)) {
        setPaymentMethods(data.paymentMethods);
        if (data.paymentMethods.length > 0) {
          setPaymentMethod(data.paymentMethods[0].id);
        }
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!order || !proofFile) return;
    setError("");
    setLoading(true);

    try {
      const fd = new FormData();
      fd.append("orderId", order.id);
      fd.append("paymentMethod", paymentMethod);
      fd.append("senderName", senderName);
      fd.append("transactionRef", transactionRef);
      fd.append("amountTransferred", amountTransferred);
      fd.append("transferDate", transferDate);
      fd.append("proof", proofFile);

      const res = await fetch("/api/payments/submit", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Failed to submit payment proof.");
      } else {
        setStatusMsg(
          "Payment submitted — awaiting verification. Access will be granted once an admin verifies the transfer."
        );
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (!productSlug) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 text-center text-sm text-slate-600">
        No product selected for checkout.
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl leading-tight text-slate-900 sm:text-5xl">
        Manual payment checkout
      </h1>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {statusMsg ? (
        <Card>
          <CardHeader>
            <CardTitle>Payment Submitted</CardTitle>
            <CardDescription>{statusMsg}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              variant="primary"
              onClick={() => router.push("/dashboard")}
            >
              Go to My Account
            </Button>
          </CardContent>
        </Card>
      ) : order ? (
        <div className="space-y-6">
          <Card className="border-ink/15 shadow-[6px_6px_0_0_var(--color-highlight)]">
            <CardHeader>
              <CardTitle>
                Order <span className="font-mono text-sm font-semibold">{order.orderNumber}</span>
              </CardTitle>
              <CardDescription>
                Exact amount to transfer:{" "}
                <span className="font-semibold text-slate-900">
                  {order.currency} {order.total.toLocaleString()}
                </span>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-slate-600">
              <p>
                Select one of the three payment methods below, transfer the
                exact amount, and upload your payment proof. Access is granted
                only after admin verification.
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {paymentMethods.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id)}
                    className={`rounded-md border px-3 py-2.5 text-sm font-semibold transition-colors ${
                      paymentMethod === m.id
                        ? "border-ink bg-ink text-paper"
                        : "border-ink/15 bg-white text-slate-700 hover:border-ink/40"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              {(() => {
                const selected = paymentMethods.find((m) => m.id === paymentMethod);
                if (!selected) return null;
                return (
                  <div className="rounded-md border border-ink/15 bg-paper/60 p-4 text-sm text-slate-700">
                    <p className="font-semibold text-slate-900">
                      {selected.bankOrWalletName} — transfer details
                    </p>
                    <dl className="mt-2 space-y-1">
                      <div className="flex justify-between gap-4">
                        <dt className="text-slate-500">Account holder</dt>
                        <dd className="font-medium text-slate-900">
                          {selected.accountHolderName || "—"}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-slate-500">Account number</dt>
                        <dd className="font-mono font-medium text-slate-900">
                          {selected.accountNumber || "—"}
                        </dd>
                      </div>
                      {selected.iban ? (
                        <div className="flex justify-between gap-4">
                          <dt className="text-slate-500">IBAN</dt>
                          <dd className="font-mono font-medium text-slate-900">
                            {selected.iban}
                          </dd>
                        </div>
                      ) : null}
                    </dl>
                    {selected.instructions ? (
                      <p className="mt-3 text-xs leading-relaxed text-slate-600">
                        {selected.instructions}
                      </p>
                    ) : null}
                  </div>
                );
              })()}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Submit Payment Proof</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    Sender Name
                  </label>
                  <Input
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Account holder name"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    Transaction / Reference ID
                  </label>
                  <Input
                    required
                    value={transactionRef}
                    onChange={(e) => setTransactionRef(e.target.value)}
                    placeholder="e.g. TID123456789"
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">
                      Amount Transferred ({order.currency})
                    </label>
                    <Input
                      type="number"
                      required
                      value={amountTransferred}
                      onChange={(e) => setAmountTransferred(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">
                      Transfer Date
                    </label>
                    <Input
                      type="date"
                      required
                      value={transferDate}
                      onChange={(e) => setTransferDate(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    Payment Proof (JPG, PNG, WEBP, or PDF, max 5MB)
                  </label>
                  <Input
                    type="file"
                    required
                    accept="image/jpeg,image/png,image/webp,application/pdf"
                    onChange={(e) => setProofFile(e.target.files?.[0] ?? null)}
                  />
                </div>
                <Button
                  type="submit"
                  variant="primary"
                  className="w-full"
                  disabled={loading}
                >
                  {loading ? "Submitting..." : "Submit Payment Proof"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      ) : (
        <p className="text-sm text-slate-500">Preparing your order...</p>
      )}
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-12 text-sm text-slate-500">
          Loading checkout...
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
