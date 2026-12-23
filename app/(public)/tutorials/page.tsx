import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedTutorials } from "@/lib/services/catalog";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Free Tutorials & Articles | Waleed Afzal Learn",
  description:
    "Free programming tutorials, web development guides, and interview prep.",
};

export const instant = false;

export default async function TutorialsPage() {
  const tutorials = await getPublishedTutorials();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Free Tutorials & Articles
        </h1>
        <p className="mt-2 text-slate-600">
          Practical guides on HTML, CSS, JavaScript, React, Next.js, Node.js,
          and databases.
        </p>
      </div>

      {tutorials.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
          <p className="text-sm font-medium text-slate-700">
            No published tutorials yet.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Tutorials published from the Admin Console will appear here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tutorials.map((post) => (
            <Card key={post.id} className="flex flex-col justify-between">
              <CardHeader>
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {post.tags.slice(0, 2).map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
                <CardTitle className="line-clamp-2">
                  <Link
                    href={`/tutorials/${post.slug}`}
                    className="hover:text-indigo-600"
                  >
                    {post.title}
                  </Link>
                </CardTitle>
                <CardDescription className="line-clamp-3">
                  {post.excerpt}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link
                  href={`/tutorials/${post.slug}`}
                  className="text-sm font-medium text-indigo-600 hover:underline"
                >
                  Read tutorial →
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
