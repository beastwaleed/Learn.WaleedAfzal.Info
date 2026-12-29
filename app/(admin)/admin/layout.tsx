import type { Metadata } from "next";
import Link from "next/link";
import {
  LayoutDashboard,
  Clock,
  ShoppingBag,
  Package,
  BookOpen,
  FileText,
  Users,
  Settings,
  ShieldCheck,
  Tags,
  BarChart3,
} from "lucide-react";
import { requireAdmin } from "@/lib/auth-helpers";
import { LogoutButton } from "@/components/auth/logout-button";

export const instant = false;

export const metadata: Metadata = {
  title: "Admin Console",
  robots: { index: false, follow: false },
};

const adminNav = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/payments/pending", label: "Pending Payments", icon: Clock },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/categories", label: "Categories", icon: Tags },
  { href: "/admin/courses", label: "Courses", icon: BookOpen },
  { href: "/admin/tutorials", label: "Tutorials / Blog", icon: FileText },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/settings/payments", label: "Payment Settings", icon: Settings },
  { href: "/admin/reports", label: "Reports", icon: BarChart3 },
  { href: "/admin/audit-logs", label: "Audit Logs", icon: ShieldCheck },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await requireAdmin();

  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-ink bg-ink text-paper">
        <div className="mx-auto flex h-[60px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-5">
            <Link href="/admin" className="font-display text-xl tracking-tight text-paper">
              Admin console
            </Link>
            <Link
              href="/"
              className="text-xs font-medium text-slate-300 underline decoration-slate-600 underline-offset-4 hover:text-highlight"
            >
              View public site
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-slate-300">
              {admin.email} ({admin.role})
            </span>
            <LogoutButton />
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:px-8">
        <aside className="lg:col-span-3">
          <nav className="space-y-1 rounded-xl border border-ink/12 bg-white p-3">
            {adminNav.map((item) => {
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
