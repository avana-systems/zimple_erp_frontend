"use client";

import { useRef, useState } from "react";
import { UploadCloud } from "lucide-react";
import { ITEM_IMAGE_TYPES, ITEM_TEXT } from "@zimple/shared";
import { cn } from "@/lib/utils/cn";

/** "Click to upload or drag & drop" box with Browse Files; hands over the picked image files. */
export function ImageDropZone({ disabled, onFiles }: { disabled: boolean; onFiles: (files: File[]) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const accepted = ITEM_IMAGE_TYPES.split(",");
  const take = (list: FileList | null) => {
    const files = Array.from(list ?? []).filter((file) => accepted.includes(file.type));
    if (files.length) onFiles(files);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        if (!disabled) take(e.dataTransfer.files);
      }}
      className={cn(
        "flex aspect-square flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed p-4 text-center",
        over ? "border-primary bg-muted" : "border-border bg-surface-soft",
      )}
    >
      <UploadCloud aria-hidden className="size-7 text-primary" />
      <p className="text-2xs font-semibold text-foreground">{ITEM_TEXT.uploadTitle}</p>
      <p className="text-3xs leading-4 text-muted-foreground">{ITEM_TEXT.uploadHint}</p>
      <button
        type="button"
        disabled={disabled}
        onClick={() => input.current?.click()}
        className="rounded-lg bg-primary px-3 py-1.5 text-2xs font-semibold text-white hover:bg-primary-strong disabled:opacity-50"
      >
        {ITEM_TEXT.browseFiles}
      </button>
      <input
        ref={input}
        type="file"
        accept={ITEM_IMAGE_TYPES}
        multiple
        hidden
        onChange={(e) => {
          take(e.target.files);
          e.target.value = "";
        }}
      />
    </div>
  );
}
