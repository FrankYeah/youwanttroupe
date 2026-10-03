import type { Img } from "./types";

// ImageKit 的網址縮圖。舊站直接載原圖，手機打開「活動演出」頁什麼都沒點就下載 89 MB；
// 這裡一律要求縮到需要的寬度，ImageKit 會依瀏覽器自動轉成 WebP／AVIF。
//
// ⚠️ 一定要帶 tr=w-…：超過約 2500 萬像素的原圖，ImageKit 不帶轉換參數會直接回 400（舊站有 3 張就是這樣破圖）。

const WIDTHS = [360, 540, 720, 960, 1280, 1600, 2000, 2400];

export function ik(src: string, width: number): string {
  if (!src.includes("ik.imagekit.io")) return src;
  const [base, query = ""] = src.split("?");
  const params = query.split("&").filter((p) => p && !p.startsWith("tr="));
  params.unshift(`tr=w-${Math.round(width)}`);
  return `${base}?${params.join("&")}`;
}

/** 依原圖寬度產生 srcset（不要求比原圖更寬的版本） */
export function srcSet(img: Img, max = 2400): string {
  const cap = Math.min(img.w, max);
  const widths = WIDTHS.filter((w) => w < cap);
  widths.push(cap);
  return widths.map((w) => `${ik(img.src, w)} ${w}w`).join(", ");
}

/** 分享預覽圖（Facebook、LINE）：1200×630，ImageKit 自動找主體裁切 */
export function ogImage(img: Img): string {
  if (!img.src.includes("ik.imagekit.io")) return img.src;
  const [base, query = ""] = img.src.split("?");
  const params = query.split("&").filter((p) => p && !p.startsWith("tr="));
  params.unshift("tr=w-1200,h-630,fo-auto");
  return `${base}?${params.join("&")}`;
}
