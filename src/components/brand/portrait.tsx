import Image from "next/image";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * Astha's photo in an arch frame. Until a photo is added in
 * src/content/site.ts, a clearly labelled placeholder is shown.
 */
export function Portrait({ className, sizes = "(min-width: 1024px) 28rem, 90vw" }: { className?: string; sizes?: string }) {
  const photo = site.founder.photo;

  return (
    <div
      className={cn(
        "relative aspect-[4/5] w-full overflow-hidden rounded-t-full border-4 border-white bg-navy-900 bg-azulejo shadow-lift ring-1 ring-gold-400/60",
        className,
      )}
    >
      {photo ? (
        <Image
          src={photo.src}
          width={photo.width}
          height={photo.height}
          alt={`${site.founder.name}, ${site.founder.role.toLowerCase()} at ${site.name}`}
          sizes={sizes}
          className="size-full object-cover"
        />
      ) : (
        <div className="flex size-full flex-col items-center justify-end gap-3 p-8 pb-12 text-center">
          <span className="placeholder-token">[YOUR PHOTO]</span>
          <span className="max-w-[16rem] text-sm text-navy-200">
            Photo of {site.founder.name} goes here
          </span>
        </div>
      )}
    </div>
  );
}
