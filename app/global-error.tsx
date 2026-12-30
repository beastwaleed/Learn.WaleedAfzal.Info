"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-paper text-ink">
        <div className="max-w-md text-center space-y-4 px-4">
          <h2 className="font-display text-3xl">Something went wrong</h2>
          <p className="text-sm text-slate-600">
            The page could not load. Please reload or try again.
          </p>
          <button
            onClick={() => reset()}
            className="rounded-md border border-cobalt bg-cobalt px-4 py-2 text-sm font-semibold text-white"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}