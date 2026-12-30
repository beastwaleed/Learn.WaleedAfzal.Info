"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [resetUrl, setResetUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setMessage("");
    setResetUrl("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Unable to process request.");
      } else {
        setMessage(data.message);
        if (data.resetUrl) setResetUrl(data.resetUrl);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="paper-grid flex min-h-screen items-center justify-center bg-paper px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="flex flex-col items-center text-center">
          <Link
            href="/"
            className="mb-3 inline-flex items-center"
            aria-label="Learn with Waleed — Home"
          >
            <Image
              src="/logo.png"
              alt="Learn with Waleed"
              width={396}
              height={144}
              priority
              className="h-14 w-auto"
            />
          </Link>
        </div>

        <Card className="border-ink/15 shadow-[6px_6px_0_0_var(--color-highlight)]">
          <CardHeader>
            <CardTitle className="font-display text-3xl font-normal leading-tight">
              Forgot your password?
            </CardTitle>
            <CardDescription>
              Enter your email and we will generate a reset link.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                  {error}
                </div>
              )}
              {message && (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
                  {message}
                </div>
              )}

              <div className="space-y-1.5">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-slate-700"
                >
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <Button
                type="submit"
                variant="primary"
                className="w-full"
                disabled={loading}
              >
                {loading ? "Generating..." : "Generate reset link"}
              </Button>
            </form>

            {resetUrl && (
              <div className="mt-5 space-y-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-3 text-sm text-amber-800">
                <p className="font-medium">
                  Email is not configured. Copy this link to reset your password:
                </p>
                <input
                  readOnly
                  value={resetUrl}
                  className="w-full rounded border border-amber-300 bg-white px-2 py-1 text-xs"
                  onFocus={(e) => e.target.select()}
                />
                <a
                  href={resetUrl}
                  className="inline-block font-medium text-indigo-600 hover:underline"
                >
                  Open reset page
                </a>
              </div>
            )}

            <p className="mt-5 text-center text-sm text-slate-600">
              Remembered it?{" "}
              <Link
                href="/login"
                className="font-medium text-indigo-600 hover:underline"
              >
                Back to sign in
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}