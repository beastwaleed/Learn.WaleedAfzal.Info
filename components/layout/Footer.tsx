import Link from "next/link";
import { BookOpen } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <BookOpen className="h-4 w-4" />
              </div>
              <span className="text-base font-bold text-slate-900">
                Waleed Afzal Learn
              </span>
            </Link>
            <p className="text-sm text-slate-600">
              Practical programming notes, recorded courses, cheat sheets, and
              free tutorials for developers.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-slate-900">
              Products
            </h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/courses" className="hover:text-slate-900">
                  Recorded Courses
                </Link>
              </li>
              <li>
                <Link href="/notes" className="hover:text-slate-900">
                  Programming Notes
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-slate-900">
                  Cheat Sheets & Bundles
                </Link>
              </li>
              <li>
                <Link href="/tutorials" className="hover:text-slate-900">
                  Free Tutorials
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-slate-900">
              Company
            </h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/about" className="hover:text-slate-900">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-slate-900">
                  Contact & Support
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-slate-900">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-slate-900">
              Legal
            </h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/terms" className="hover:text-slate-900">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-slate-900">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-slate-900">
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 text-center text-xs text-slate-500">
          © 2026 Waleed Afzal Learn (learn.waleedafzal.info).
          All rights reserved.
        </div>
      </div>
    </footer>
  );
}
