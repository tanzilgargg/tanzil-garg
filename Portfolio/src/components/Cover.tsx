import Image from "next/image";
import type { Visual } from "@/content/types";
import { Art } from "./Art";

type Props = {
  visual: Visual;
  seed: string;
  /** CSS aspect ratio, e.g. "16 / 10" */
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/**
 * One component for every project visual: image → video → generative art.
 */
export function Cover({ visual, seed, ratio, sizes = "(max-width: 900px) 100vw, 60vw", priority, className = "" }: Props) {
  const style = ratio ? ({ ["--ar" as string]: ratio } as React.CSSProperties) : undefined;
  return (
    <div className={`cover ${className}`} style={style}>
      {visual.video ? (
        <video
          src={visual.video}
          poster={visual.image}
          muted
          loop
          playsInline
          autoPlay
          aria-label={visual.alt}
        />
      ) : visual.image ? (
        <Image src={visual.image} alt={visual.alt} fill sizes={sizes} priority={priority} />
      ) : (
        <Art kind={visual.art} seed={seed} label={visual.alt} />
      )}
    </div>
  );
}
