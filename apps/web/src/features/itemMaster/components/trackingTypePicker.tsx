import { ITEM_TRACKING_OPTIONS, type ItemTrackingType } from "@zimple/shared";
import { cn } from "@/lib/utils/cn";

type TrackingTypePickerProps = { value: ItemTrackingType; onChange: (type: ItemTrackingType) => void; name: string };

/** Simple / Advanced / Hybrid radio cards with a line on what each tracks. */
export function TrackingTypePicker({ value, onChange, name }: TrackingTypePickerProps) {
  return (
    <div role="radiogroup" className="grid gap-2 sm:grid-cols-3">
      {ITEM_TRACKING_OPTIONS.map((option) => {
        const checked = option.type === value;
        return (
          <label
            key={option.type}
            className={cn(
              "flex cursor-pointer gap-2 rounded-lg border p-3",
              checked ? "border-primary bg-muted/60 ring-1 ring-primary" : "border-border bg-white hover:border-primary/50",
            )}
          >
            <input type="radio" name={name} value={option.type} checked={checked} onChange={() => onChange(option.type)} className="mt-0.5 accent-primary" />
            <span className="flex flex-col gap-0.5">
              <span className="text-xs font-semibold text-foreground">{option.label}</span>
              <span className="text-3xs leading-4 text-muted-foreground">{option.hint}</span>
            </span>
          </label>
        );
      })}
    </div>
  );
}
