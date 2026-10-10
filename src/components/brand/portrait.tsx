import Image from "next/image";
import { brand } from "@/content/site";
import { cn } from "@/lib/cn";

type PortraitProps = {
  /** Describes the photo; also used as the placeholder note while there is no photo. */
  labels: { alt: string; placeholder: string };
  className?: string;
  sizes?: string;
};

/**
 * Astha's photo in an arch frame. Until a photo is added in
 * src/content/site.ts, a clearly labelled placeholder is shown.
 */
export function Portrait({ labels, className, sizes = "(min-width: 1024px) 28rem, 90vw" }: PortraitProps) {
  const photo = brand.founder.photo;

  return (
    <div
      className={cn(
        "relative aspect-[4/5] w-full overflow-hidden rounded-t-full border-4 border-card bg-navy-900 bg-azulejo shadow-lift ring-1 ring-gold-400/60",
        className,
      )}
    >
      {photo ? (
        <Image
          src={photo.src}
          width={photo.width}
          height={photo.height}
          alt={labels.alt}
          sizes={sizes}
          // Served as the original file: re-encoding would lose detail.
          unoptimized
          className="size-full object-cover"
        />
      ) : (
        <div className="theme-dark flex size-full flex-col items-center justify-end gap-3 p-8 pb-12 text-center">
          <span lang="en" className="placeholder-token">
            [YOUR PHOTO]
          </span>
          <span className="max-w-[16rem] text-sm text-navy-200">{labels.placeholder}</span>
        </div>
      )}
    </div>
  );
}
