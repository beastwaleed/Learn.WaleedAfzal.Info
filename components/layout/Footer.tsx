import Link from "next/link";
import Image from "next/image";

const footerColumns = [
  {
    title: "Learn",
    links: [
      { href: "/courses", label: "Recorded courses" },
      { href: "/notes", label: "Notes & PDFs" },
      { href: "/resources", label: "Cheat sheets & bundles" },
      { href: "/tutorials", label: "Free tutorials" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact & support" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/terms", label: "Terms & conditions" },
      { href: "/privacy", label: "Privacy policy" },
      { href: "/refund-policy", label: "Refund policy" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t-2 border-ink bg-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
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
                className="h-14 w-auto"
              />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-600">
              Practical programming notes, recorded courses, cheat sheets, and
              free tutorials for developers. Every purchase stays in your
              account library.
            </p>
            <p className="font-mono text-xs text-slate-500">
              learn.waleedafzal.info
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h4 className="mb-3 text-sm font-semibold text-ink">
                  {column.title}
                </h4>
                <ul className="space-y-2.5 text-sm text-slate-600">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="transition-colors hover:text-cobalt"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-ink/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Learn with Waleed. All rights reserved.</p>
          <p>Made in Pakistan for developers everywhere.</p>
        </div>
      </div>
    </footer>
  );
}
