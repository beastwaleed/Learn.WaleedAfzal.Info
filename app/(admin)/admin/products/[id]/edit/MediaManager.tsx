"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import {
  uploadProductFile,
  removeProductFile,
  uploadProductThumbnail,
  removeProductThumbnail,
  regenerateProductPreview,
} from "../../actions";

type ActionResult = { ok: boolean; message: string } | null;

function SubmitButton({ label, pendingLabel }: { label: string; pendingLabel: string }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" variant="primary" disabled={pending}>
      {pending ? pendingLabel : label}
    </Button>
  );
}

function StatusMessage({ state }: { state: ActionResult }) {
  if (!state) return null;
  return (
    <p
      className={
        state.ok
          ? "text-sm text-emerald-600"
          : "text-sm text-red-600"
      }
    >
      {state.message}
    </p>
  );
}

export function MediaManager({
  productId,
  hasThumbnail,
  thumbnailUrl,
  hasPrivateFile,
  privateFileKey,
  previewPages,
  hasPreview,
}: {
  productId: string;
  hasThumbnail: boolean;
  thumbnailUrl?: string;
  hasPrivateFile: boolean;
  privateFileKey?: string;
  previewPages: number[];
  hasPreview: boolean;
}) {
  const [thumbState, thumbAction] = useActionState(uploadProductThumbnail, null);
  const [removeThumbState, removeThumbAction] = useActionState(removeProductThumbnail, null);
  const [fileState, fileAction] = useActionState(uploadProductFile, null);
  const [removeFileState, removeFileAction] = useActionState(removeProductFile, null);
  const [previewState, previewAction] = useActionState(regenerateProductPreview, null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedThumb, setSelectedThumb] = useState<File | null>(null);
  const [previewInput, setPreviewInput] = useState(previewPages.join(", "));

  return (
    <div className="space-y-6">
      {/* Thumbnail */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-900">Thumbnail image</h3>
        {hasThumbnail && thumbnailUrl ? (
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={thumbnailUrl}
              alt="Thumbnail"
              className="h-20 w-20 rounded-md border border-slate-200 object-cover"
            />
            <form action={removeThumbAction}>
              <input type="hidden" name="id" value={productId} />
              <Button type="submit" variant="outline" size="sm">
                Remove thumbnail
              </Button>
            </form>
          </div>
        ) : (
          <p className="text-sm text-slate-500">No thumbnail uploaded yet.</p>
        )}
        <form
          action={thumbAction}
          className="flex flex-col gap-2 sm:flex-row sm:items-center"
        >
          <input type="hidden" name="id" value={productId} />
          <input
            type="file"
            name="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="text-sm"
            required
            onChange={(e) => setSelectedThumb(e.target.files?.[0] ?? null)}
          />
          <SubmitButton label="Upload thumbnail" pendingLabel="Uploading..." />
        </form>
        {selectedThumb && (
          <p className="text-xs text-slate-500">
            Selected: {selectedThumb.name} ({Math.round(selectedThumb.size / 1024)} KB)
          </p>
        )}
        <StatusMessage state={thumbState} />
        <StatusMessage state={removeThumbState} />
        <p className="text-xs text-slate-500">
          Upload a JPG, PNG, or WebP image. It shows on the product page and in search results.
        </p>
      </section>

      {/* Paid file */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-900">Paid file (for customers)</h3>
        {hasPrivateFile ? (
          <p className="text-sm text-slate-700">
            Current file: <span className="font-mono text-xs">{privateFileKey}</span>
          </p>
        ) : (
          <p className="text-sm text-slate-500">No file uploaded yet.</p>
        )}
        <form action={fileAction} className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <input type="hidden" name="id" value={productId} />
          <input
            type="file"
            name="file"
            accept=".pdf,.zip,.doc,.docx,.txt,application/pdf,application/zip"
            className="text-sm"
            required
            onChange={(e) => setSelectedFile(e.target.files?.[0] ?? null)}
          />
          <SubmitButton label="Upload file" pendingLabel="Uploading..." />
        </form>
        {selectedFile && (
          <p className="text-xs text-slate-500">
            Selected: {selectedFile.name} ({Math.round(selectedFile.size / 1024)} KB)
          </p>
        )}
        {hasPrivateFile && (
          <form action={removeFileAction}>
            <input type="hidden" name="id" value={productId} />
            <Button type="submit" variant="outline" size="sm">
              Remove file
            </Button>
          </form>
        )}
        <StatusMessage state={fileState} />
        <StatusMessage state={removeFileState} />
        <p className="text-xs text-slate-500">
          PDF, ZIP, DOC, DOCX, or TXT. Up to 25 MB. Stored in cloud storage and given to customers after payment.
        </p>
      </section>

      {/* Preview pages */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-900">Preview pages (shown to non-buyers)</h3>
        {hasPreview ? (
          <p className="text-sm text-emerald-600">
            Preview ready: {previewPages.join(", ")} {previewPages.length === 1 ? "page" : "pages"}.
          </p>
        ) : (
          <p className="text-sm text-slate-500">
            No preview generated yet. Upload the paid PDF first, then choose pages.
          </p>
        )}
        <form action={previewAction} className="flex flex-col gap-2 sm:flex-row sm:items-end">
          <input type="hidden" name="id" value={productId} />
          <div className="flex-1">
            <label className="mb-1 block text-xs text-slate-600">
              Pages to include (for example 1, 2, 5-7)
            </label>
            <input
              name="previewPages"
              value={previewInput}
              onChange={(e) => setPreviewInput(e.target.value)}
              placeholder="1, 2, 3"
              className="h-11 w-full rounded-md border border-ink/20 px-3 text-sm"
            />
          </div>
          <SubmitButton label="Generate preview" pendingLabel="Generating..." />
        </form>
        <StatusMessage state={previewState} />
        <p className="text-xs text-slate-500">
          These pages are extracted from the paid PDF and shown on the product page to everyone.
        </p>
      </section>
    </div>
  );
}
