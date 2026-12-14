import { Star, Trash2 } from "lucide-react";
import { ITEM_IMAGE_VIEW_LABELS, ITEM_TEXT, type ItemImageView } from "@zimple/shared";
import { Pill } from "@/components/layout/pill";
import { formatFileSize } from "../lib/formatFileSize";

type ImageTileProps = {
  src: string;
  fileName: string;
  fileSize: number;
  view: ItemImageView;
  primary: boolean;
  note?: string;
  busy: boolean;
  onMakePrimary?: () => void;
  onRemove: () => void;
};

/** One pack shot: the picture with its PRIMARY / view tag, file name and size, and its actions. */
export function ImageTile({ src, fileName, fileSize, view, primary, note, busy, onMakePrimary, onRemove }: ImageTileProps) {
  return (
    <figure className="flex flex-col overflow-hidden rounded-lg border border-border bg-white">
      <div className="relative aspect-square bg-secondary">
        {/* eslint-disable-next-line @next/next/no-img-element -- pack shots come from the API's media store or a local preview */}
        <img src={src} alt={fileName} className="size-full object-contain" />
        <Pill tone={primary ? "indigo" : "soft"} className="absolute top-2 left-2">
          {primary ? ITEM_TEXT.primaryImage : ITEM_IMAGE_VIEW_LABELS[view]}
        </Pill>
      </div>
      <figcaption className="flex items-center justify-between gap-2 px-2.5 py-2">
        <span className="flex min-w-0 flex-col">
          <span className="truncate text-2xs font-medium text-foreground">{fileName}</span>
          <span className="text-3xs text-muted-foreground">{note ?? formatFileSize(fileSize)}</span>
        </span>
        <span className="flex shrink-0">
          {onMakePrimary && !primary && (
            <button
              type="button"
              disabled={busy}
              aria-label={ITEM_TEXT.makePrimary}
              title={ITEM_TEXT.makePrimary}
              onClick={onMakePrimary}
              className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-primary disabled:opacity-50"
            >
              <Star aria-hidden className="size-3.5" />
            </button>
          )}
          <button
            type="button"
            disabled={busy}
            aria-label={ITEM_TEXT.removeImage}
            title={ITEM_TEXT.removeImage}
            onClick={onRemove}
            className="rounded-md p-1.5 text-muted-foreground hover:bg-danger-soft hover:text-destructive disabled:opacity-50"
          >
            <Trash2 aria-hidden className="size-3.5" />
          </button>
        </span>
      </figcaption>
    </figure>
  );
}
