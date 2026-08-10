"use client";

import { useRef, useState } from "react";
import { ExternalLink, IdCard, Upload, X } from "lucide-react";

const ACCEPTED_TYPES = "application/pdf,image/jpeg,image/png";

interface UploadedFile {
  id: string;
  file: File;
  previewUrl: string;
}

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function DocumentUploadCard() {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFilesSelected = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;

    const newFiles: UploadedFile[] = Array.from(fileList).map((file) => ({
      id: crypto.randomUUID(),
      file,
      previewUrl: URL.createObjectURL(file),
    }));

    setFiles((prev) => [...prev, ...newFiles]);
  };

  const removeFile = (id: string) => {
    setFiles((prev) => {
      const target = prev.find((f) => f.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((f) => f.id !== id);
    });
  };

  return (
    <div className="rounded-2xl border border-surface-border bg-surface-subtle p-4 sm:p-6">
      <div className="flex items-start gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <IdCard className="size-6" />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-base font-semibold text-foreground">Photo ID</h3>
            <span className="rounded-full border border-surface-border bg-white px-2.5 py-0.5 text-xs font-medium text-foreground">
              Optional
            </span>
          </div>
          <p className="mt-1 text-sm text-surface-muted">
            Passport or driving licence (within 5 years)
          </p>
        </div>
      </div>

      <div className="mt-4">
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED_TYPES}
          multiple
          className="hidden"
          onChange={(e) => {
            handleFilesSelected(e.target.files);
            e.target.value = "";
          }}
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-surface-border bg-white px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          <Upload className="size-4" />
          Upload file
        </button>
        <p className="mt-2 text-xs text-surface-muted">
          PDF, JPG or PNG · max 10 MB each · add as many as you like
        </p>
      </div>

      {files.length > 0 && (
        <ul className="mt-4 space-y-2">
          {files.map(({ id, file, previewUrl }) => (
            <li
              key={id}
              className="flex items-center gap-2 rounded-xl border border-surface-border bg-white p-3"
            >
              <a
                href={previewUrl}
                target="_blank"
                className="flex min-w-0 flex-1 items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary hover:underline"
              >
                <ExternalLink className="size-4 shrink-0 text-surface-muted" />
                <span className="truncate">{file.name}</span>
              </a>

              <span className="shrink-0 text-xs text-surface-muted">
                {formatFileSize(file.size)}
              </span>

              <button
                type="button"
                onClick={() => removeFile(id)}
                aria-label={`Remove ${file.name}`}
                className="shrink-0 rounded-md p-1 text-surface-muted hover:bg-surface-border hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
