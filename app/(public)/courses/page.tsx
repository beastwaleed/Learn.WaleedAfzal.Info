import type { Metadata } from "next";
import { connection } from "next/server";
import { getPublishedProducts } from "@/lib/services/catalog";
import { ProductCard } from "@/components/catalog/ProductCard";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Recorded Courses",
  description:
    "Structured, pre-recorded programming and web development courses on HTML, CSS, JavaScript, React, Next.js, and MongoDB.",
  path: "/courses",
  keywords: [
    "programming courses",
    "web development courses",
    "recorded coding courses",
  ],
});

export const instant = false;

export default async function CoursesPage() {
  await connection();
  const courses = await getPublishedProducts(["course"]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-4xl leading-tight text-slate-900 sm:text-5xl">
          Recorded courses
        </h1>
        <p className="mt-2 text-slate-600">
          Step-by-step pre-recorded courses with structured modules and lessons.
        </p>
      </div>

      {courses.length === 0 ? (
        <div className="rounded-lg border border-dashed border-ink/25 bg-white/70 p-12 text-center">
          <p className="text-sm font-medium text-slate-700">
            No published courses yet.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Courses published from the Admin Console will appear here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <ProductCard key={course.id} product={course} />
          ))}
        </div>
      )}
    </div>
  );
}
