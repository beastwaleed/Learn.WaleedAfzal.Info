import { notFound } from "next/navigation";
import { getPublishedTutorialBySlug } from "@/lib/services/catalog";
import { Badge } from "@/components/ui/badge";

export const instant = false;

export default async function TutorialDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tutorial = await getPublishedTutorialBySlug(slug);

  if (!tutorial) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 space-y-4">
        <div className="flex flex-wrap gap-2">
          {tutorial.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {tutorial.title}
        </h1>
        <p className="text-sm text-slate-500">By {tutorial.authorName}</p>
      </div>

      <div className="whitespace-pre-line text-base leading-relaxed text-slate-700">
        {tutorial.content}
      </div>
    </article>
  );
}
