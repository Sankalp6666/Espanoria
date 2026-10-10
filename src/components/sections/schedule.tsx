import type { ScheduleSlot } from "@/content/types";
import { RichText } from "@/components/ui/rich-text";

/** A sample day, shown as a vertical timeline (designed for navy sections). */
export function Schedule({ slots }: { slots: readonly ScheduleSlot[] }) {
  return (
    <ol className="relative grid gap-6 border-s-2 border-gold-400/60 ps-6 sm:ps-8">
      {slots.map((slot, index) => (
        <li key={`${slot.title}-${index}`} className="relative">
          <span
            aria-hidden="true"
            className="absolute -start-[2.05rem] top-1.5 dot-gradient size-4 rounded-full sm:-start-[2.55rem]"
          />
          {slot.time ? (
            <p className="mb-1 text-sm font-semibold tracking-[0.12em] text-gold-400 uppercase">
              <RichText text={slot.time} />
            </p>
          ) : null}
          <h3 className="text-xl font-semibold">
            <RichText text={slot.title} />
          </h3>
          <p className="mt-1">
            <RichText text={slot.text} />
          </p>
        </li>
      ))}
    </ol>
  );
}
