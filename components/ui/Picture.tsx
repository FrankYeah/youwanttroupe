import type { Img } from "@/lib/types";
import { ik, srcSet } from "@/lib/ik";

type Props = {
  img: Img;
  alt: string;
  /** 這張圖在版面上佔多寬（給瀏覽器挑尺寸用），例："(min-width: 1024px) 33vw, 100vw" */
  sizes: string;
  className?: string;
  /** 首屏的主圖：不延遲載入、優先下載 */
  priority?: boolean;
  /** 最大要求寬度（縮圖格子不需要 2400px） */
  max?: number;
};

export function Picture({ img, alt, sizes, className, priority, max }: Props) {
  return (
    <img
      src={ik(img.src, Math.min(img.w, 960))}
      srcSet={srcSet(img, max)}
      sizes={sizes}
      width={img.w}
      height={img.h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
      className={className}
    />
  );
}
