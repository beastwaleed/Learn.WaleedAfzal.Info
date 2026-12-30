import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getCurrentUser } from "@/lib/auth-helpers";
import { connection } from "next/server";
import { Button } from "@/components/ui/button";
import { LogoutButton } from "@/components/auth/logout-button";

const navLinks = [
  { href: "/courses", label: "Courses" },
  { href: "/notes", label: "Notes" },
  { href: "/resources", label: "Bundles" },
  { href: "/tutorials", label: "Tutorials" },
  { href: "/about", label: "About" },
];

export async function Navbar() {
  await connection();
  let user = null;
  try {
    user = await getCurrentUser();
  } catch {
    user = null;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center transition-opacity hover:opacity-80"
          aria-label="Learn with Waleed — Home"
        >
          <Image
            src="/logo.png"
            alt="Learn with Waleed"
            width={396}
            height={144}
            priority
            className="h-11 w-auto sm:h-12"
          />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-sm px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-ink/[0.05] hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              {(user.role === "admin" || user.role === "super_admin") && (
                <Link href="/admin">
                  <Button variant="outline" size="sm">
                    Admin console
                  </Button>
                </Link>
              )}
              <Link href="/dashboard">
                <Button variant="default" size="sm">
                  My library
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
              <LogoutButton />
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden rounded-sm px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-ink/[0.05] hover:text-ink sm:block"
              >
                Sign in
              </Link>
              <Link href="/register">
                <Button variant="default" size="sm">
                  Start learning
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
