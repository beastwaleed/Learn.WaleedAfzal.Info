import type { Metadata } from "next";
import { getPublishedProducts } from "@/lib/services/catalog";
import { ProductCard } from "@/components/catalog/ProductCard";

export const metadata: Metadata = {
  title: "Programming Notes & PDFs | Waleed Afzal Learn",
  description:
    "Concise, exam-ready and interview-focused programming notes and PDFs.",
};

export const instant = false;

export default async function NotesPage() {
  const notes = await getPublishedProducts(["notes"]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Programming Notes & PDFs
        </h1>
        <p className="mt-2 text-slate-600">
          Downloadable study notes, guides, and structured PDF references.
        </p>
      </div>

      {notes.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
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
