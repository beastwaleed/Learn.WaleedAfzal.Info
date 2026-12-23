import Link from "next/link";
import { BookOpen, Sparkles } from "lucide-react";
import { getCurrentUser } from "@/lib/auth-helpers";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "/courses", label: "Courses" },
  { href: "/notes", label: "Notes & PDFs" },
  { href: "/resources", label: "Bundles" },
  { href: "/tutorials", label: "Tutorials" },
  { href: "/about", label: "About" },
];

export async function Navbar() {
  const user = await getCurrentUser();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white shadow-sm transition-transform group-hover:scale-105">
            <BookOpen className="h-4.5 w-4.5" />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold leading-none tracking-tight text-slate-900">
              Waleed Afzal
            </span>
            <span className="text-[11px] font-medium tracking-wide text-indigo-600">
              LEARN PLATFORM
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {user ? (
            <>
              {(user.role === "admin" || user.role === "super_admin") && (
                <Link href="/admin">
                  <Button variant="outline" size="sm">
                    Admin Console
                  </Button>
                </Link>
              )}
              <Link href="/dashboard">
                <Button variant="primary" size="sm">
                  My Library
                </Button>
              </Link>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  Sign in
                </Button>
              </Link>
              <Link href="/register">
                <Button variant="primary" size="sm" className="shadow-sm">
                  <Sparkles className="h-3.5 w-3.5" />
                  Start Learning
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
