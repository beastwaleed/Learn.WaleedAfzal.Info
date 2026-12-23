import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CreditCard,
  FileText,
  Layers,
  Lock,
  PlayCircle,
  ShieldCheck,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAF9] text-slate-900">
      <Suspense
        fallback={<div className="h-16 border-b border-slate-200 bg-white" />}
      >
        <Navbar />
      </Suspense>

      <main className="flex-1">
        {/* Asymmetric Hero */}
        <section className="relative overflow-hidden border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
            <div className="space-y-7 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/70 px-3.5 py-1 text-xs font-semibold text-indigo-700">
                <span>learn.waleedafzal.info</span>
                <span className="text-indigo-300">•</span>
                <span>Built for focused developers</span>
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Master web development with{" "}
                <span className="text-indigo-600">structured notes</span> &
                recorded courses.
              </h1>

              <p className="max-w-2xl text-lg leading-relaxed text-slate-600">
                Skip scattered tutorials. Get concise PDF study notes,
                interview-ready cheat sheets, and step-by-step recorded
                courses—all organized in your personal learning library.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link href="/courses">
                  <Button variant="primary" size="lg" className="shadow-sm">
                    Explore Courses
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/notes">
                  <Button variant="outline" size="lg">
                    Browse Notes & PDFs
                  </Button>
                </Link>
                <Link href="/tutorials">
                  <Button variant="ghost" size="lg">
                    Free Tutorials
                  </Button>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-slate-500">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Meezan Bank, Easypaisa & JazzCash
                </span>
                <span className="flex items-center gap-1.5">
                  <Lock className="h-4 w-4 text-indigo-600" />
                  Private Account Library
                </span>
                <span className="flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4 text-slate-700" />
                  Lifetime Access After Approval
                </span>
              </div>
            </div>

            {/* Interactive-looking Preview Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-slate-950 p-6 text-white shadow-xl">
                <div className="mb-5 flex items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                      Inside Your Library
                    </p>
                    <h2 className="mt-1 text-lg font-bold">
                      Full-Stack Next.js & MERN Track
                    </h2>
                  </div>
                  <Badge className="bg-emerald-500/20 text-emerald-300">
                    Verified
                  </Badge>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3">
                    <div className="flex items-center gap-3">
                      <PlayCircle className="h-5 w-5 text-indigo-400" />
                      <div>
                        <p className="text-sm font-semibold">
                          Module 1: App Router & Server Actions
                        </p>
                        <p className="text-xs text-slate-400">
                          6 recorded lessons · 1h 45m
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-emerald-400">
                      Included
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-emerald-400" />
                      <div>
                        <p className="text-sm font-semibold">
                          JavaScript & React Interview Notes
                        </p>
                        <p className="text-xs text-slate-400">
                          Downloadable PDF · 84 pages
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-emerald-400">
                      PDF
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Layers className="h-5 w-5 text-amber-400" />
                      <div>
                        <p className="text-sm font-semibold">
                          REST APIs & MongoDB Cheat Sheet
                        </p>
                        <p className="text-xs text-slate-400">
                          Quick-reference study resource
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-emerald-400">
                      Bundle
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Grid: Resource Types */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-slate-950">
                  Everything you need to level up
                </h2>
                <p className="mt-2 text-slate-600">
                  Choose between self-paced courses, concise PDFs, or free
                  tutorials.
                </p>
              </div>
              <Link
                href="/resources"
                className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
              >
                View all bundles & resources →
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <Link
                href="/courses"
                className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <BookOpen className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600">
                  Recorded Courses
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Structured modules and lessons with progress tracking, built
                  for real-world web development.
                </p>
                <p className="mt-5 text-sm font-semibold text-indigo-600">
                  Browse courses →
                </p>
              </Link>

              <Link
                href="/notes"
                className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <FileText className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700">
                  Programming Notes & PDFs
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Clean, exam-ready and interview-focused PDF notes you can
                  download and keep forever.
                </p>
                <p className="mt-5 text-sm font-semibold text-emerald-700">
                  Browse notes →
                </p>
              </Link>

              <Link
                href="/tutorials"
                className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                  <Layers className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-amber-700">
                  Free Tutorials & Guides
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  In-depth articles on HTML, CSS, JavaScript, React, Next.js,
                  Node.js, and databases.
                </p>
                <p className="mt-5 text-sm font-semibold text-amber-700">
                  Read tutorials →
                </p>
              </Link>
            </div>
          </div>
        </section>

        {/* How Manual Payment Works */}
        <section className="border-t border-slate-200 bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-2xl">
              <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                Simple, transparent manual checkout
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                No hidden fees. Pay directly via Meezan Bank, Easypaisa, or
                JazzCash and get verified access in your account.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-sm font-bold text-white">
                  1
                </div>
                <h3 className="font-bold text-slate-900">Create Your Order</h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Sign in, pick a course, note, or bundle, and get a unique
                  order reference number.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
                  <CreditCard className="h-4 w-4" />
                </div>
                <h3 className="font-bold text-slate-900">
                  Transfer & Upload Proof
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Transfer the exact PKR amount to Meezan Bank, Easypaisa, or
                  JazzCash and submit your receipt.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-sm font-bold text-white">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <h3 className="font-bold text-slate-900">
                  Verified & Unlocked
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Once our admin verifies the deposit, your purchased items
                  unlock automatically in My Library.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
