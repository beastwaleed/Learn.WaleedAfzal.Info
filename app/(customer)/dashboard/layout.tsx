import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  LayoutDashboard,
  BookOpen,
  FileText,
  ShoppingBag,
  CreditCard,
  Settings,
  LifeBuoy,
} from "lucide-react";
import { requireAuth } from "@/lib/auth-helpers";
import { LogoutButton } from "@/components/auth/logout-button";

export const instant = false;

export const metadata: Metadata = {
  title: "My Library",
  robots: { index: false, follow: false },
};

const customerNav = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/courses", label: "My Courses", icon: BookOpen },
  { href: "/dashboard/library", label: "My Library", icon: FileText },
  { href: "/dashboard/orders", label: "My Orders", icon: ShoppingBag },
  { href: "/dashboard/payments", label: "Payment History", icon: CreditCard },
  { href: "/dashboard/settings", label: "Profile Settings", icon: Settings },
  { href: "/contact", label: "Support", icon: LifeBuoy },
];

export default async function CustomerDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAuth();

  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-ink/10 bg-white">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center"
            aria-label="Learn with Waleed — Home"
          >
            <Image
              src="/logo.png"
              alt="Learn with Waleed"
              width={396}
              height={144}
              className="h-11 w-auto"
            />
          </Link>
          <div className="flex items-center gap-3 text-sm text-slate-600">
            Signed in as <span className="font-semibold text-ink">{user.name ?? user.email}</span>
            <LogoutButton />
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:px-8">
        <aside className="lg:col-span-3">
          <nav className="space-y-1 rounded-xl border border-ink/12 bg-white p-3">
            {customerNav.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-paper hover:text-ink"
                >
                  <Icon className="h-4 w-4 text-slate-500" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <main className="lg:col-span-9">{children}</main>
      </div>
    </div>
  );
}
