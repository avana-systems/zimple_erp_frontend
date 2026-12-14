"use client";

import { useState } from "react";
import { Images } from "lucide-react";
import { ITEM_IMAGE_MAX_BYTES, ITEM_TEXT, type ItemImageView } from "@zimple/shared";
import { itemMasterService } from "@/services/itemMasterService";
import { toApiError } from "@/services/toApiError";
import { useItemEditor } from "../hooks/useItemEditor";
import { useItemMutation } from "../hooks/useItemMutation";
import { nextImageView } from "../lib/nextImageView";
import { toMediaUrl } from "../lib/toMediaUrl";
import { FormSection } from "@/components/form/formSection";
import { ImageDropZone } from "./imageDropZone";
import { ImageTile } from "./imageTile";

type Upload = { file: File; view: ItemImageView };

/**
 * 04. Pack shots. On a saved item they upload, change and delete at once; on a new item they wait and upload
 * right after the item is saved.
 */
export function MediaSection() {
  const { item, state, dispatch } = useItemEditor();
  const [tooLarge, setTooLarge] = useState<string | null>(null);
  const upload = useItemMutation<Upload>(item?.id ?? null, (id, { file, view }) => itemMasterService.uploadImage(id, file, view));
  const makePrimary = useItemMutation<string>(item?.id ?? null, itemMasterService.setPrimaryImage);
  const remove = useItemMutation<string>(item?.id ?? null, itemMasterService.removeImage);
  const busy = upload.isPending || makePrimary.isPending || remove.isPending;
  const error = upload.error ?? makePrimary.error ?? remove.error;
  const saved = item?.images ?? [];

  const onFiles = (files: File[]) => {
    const big = files.find((file) => file.size > ITEM_IMAGE_MAX_BYTES);
    setTooLarge(big ? ITEM_TEXT.imageTooLarge(big.name) : null);
    const fit = files.filter((file) => file.size <= ITEM_IMAGE_MAX_BYTES);
    const taken = [...saved.map((image) => image.image_view), ...state.queued.map((image) => image.view)];
    if (!item) {
      for (const file of fit) {
        const view = nextImageView(taken);
        taken.push(view);
        dispatch({ type: "queueImages", files: [file], view });
      }
      return;
    }
    void (async () => {
      for (const file of fit) {
        const view = nextImageView(taken);
        taken.push(view);
        await upload.mutateAsync({ file, view }).catch(() => undefined);
      }
    })();
  };

  return (
    <FormSection
      number="04"
      icon={<Images className="size-4" />}
      title={ITEM_TEXT.mediaTitle}
      hint={ITEM_TEXT.mediaHint}
      badge={{ label: ITEM_TEXT.mediaBadge, tone: "soft" }}
    >
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {saved.map((image) => (
          <ImageTile
            key={image.id}
            src={toMediaUrl(image.url)}
            fileName={image.file_name}
            fileSize={image.file_size}
            view={image.image_view}
            primary={image.is_primary}
            busy={busy}
            onMakePrimary={() => makePrimary.mutate(image.id)}
            onRemove={() => remove.mutate(image.id)}
          />
        ))}
        {state.queued.map((image, index) => (
          <ImageTile
            key={image.key}
            src={image.previewUrl}
            fileName={image.file.name}
            fileSize={image.file.size}
            view={image.view}
            primary={saved.length === 0 && index === 0}
            note={ITEM_TEXT.queuedNote}
            busy={busy}
            onRemove={() => dispatch({ type: "unqueueImage", key: image.key })}
          />
        ))}
        <ImageDropZone disabled={busy} onFiles={onFiles} />
      </div>
      {(tooLarge || error) && <p className="text-2xs text-destructive">{tooLarge ?? toApiError(error).message}</p>}
    </FormSection>
  );
}
