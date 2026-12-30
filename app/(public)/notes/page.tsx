import type { Metadata } from "next";
import { connection } from "next/server";
import { getPublishedProducts } from "@/lib/services/catalog";
import { ProductCard } from "@/components/catalog/ProductCard";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Programming Notes & PDFs",
  description:
    "Concise, exam-ready and interview-focused programming notes and PDFs for JavaScript, React, Next.js, and databases.",
  path: "/notes",
  keywords: ["programming notes PDF", "JavaScript notes", "React notes PDF"],
});

export const instant = false;

export default async function NotesPage() {
  await connection();
  const notes = await getPublishedProducts(["notes"]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-4xl leading-tight text-slate-900 sm:text-5xl">
          Programming notes & PDFs
        </h1>
        <p className="mt-2 text-slate-600">
          Downloadable study notes, guides, and structured PDF references.
        </p>
      </div>

      {notes.length === 0 ? (
        <div className="rounded-lg border border-dashed border-ink/25 bg-white/70 p-12 text-center">
          <p className="text-sm font-medium text-slate-700">
            No published notes yet.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Notes published from the Admin Console will appear here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {notes.map((note) => (
            <ProductCard key={note.id} product={note} />
          ))}
        </div>
      )}
    </div>
  );
}
