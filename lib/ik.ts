import type { Img } from "./types";
import { DEPLOY_URL, withBase } from "./site";

// 圖片網址與 srcset。
//
// 兩種來源：
// 1. 客戶的 ImageKit（舊站搬來的圖）：網址帶 tr=w-… 要求縮到需要的寬度，ImageKit 會依瀏覽器自動轉成 WebP／AVIF。
//    舊站直接載原圖，手機打開「活動演出」頁什麼都沒點就下載 89 MB。
//    ⚠️ 一定要帶 tr=w-…：超過約 2500 萬像素的原圖，ImageKit 不帶轉換參數會直接回 400（舊站有 3 張就是這樣破圖）。
// 2. 本機圖（2026-12 劇團用 Google 雲端交來的新作品照片，沒有 ImageKit 的上傳權限）：
//    資料裡寫 /photos/<作品>/<編號>.webp，public/ 裡實際放 <編號>-800.webp 與 <編號>-1600.webp 兩個尺寸
//    （轉檔做法見 README「新增一個作品」）。w、h 填 1600 那張的實際尺寸。

const WIDTHS = [360, 540, 720, 960, 1280, 1600, 2000, 2400];
const LOCAL_WIDTHS = [800, 1600];

const isLocal = (src: string) => src.startsWith("/photos/");

function localSrc(img: Img, width: number): string {
  const size = LOCAL_WIDTHS.find((w) => w >= width) ?? 1600;
  return withBase(img.src.replace(/\.webp$/, `-${size}.webp`));
}

export function ik(src: string, width: number): string {
  if (!src.includes("ik.imagekit.io")) return src;
  const [base, query = ""] = src.split("?");
  const params = query.split("&").filter((p) => p && !p.startsWith("tr="));
  params.unshift(`tr=w-${Math.round(width)}`);
  return `${base}?${params.join("&")}`;
}

/** 單一網址（<img src> 的預設值） */
export function imgSrc(img: Img, width: number): string {
  return isLocal(img.src) ? localSrc(img, width) : ik(img.src, Math.min(img.w, width));
}

/** 依原圖寬度產生 srcset（不要求比原圖更寬的版本） */
export function srcSet(img: Img, max = 2400): string {
  if (isLocal(img.src)) {
    // 800 那張在原圖比 800 窄時就是原寬，這裡照比例寫實際寬度
    const small = Math.min(800, img.w);
    return [`${localSrc(img, 800)} ${small}w`, ...(img.w > 800 && max > 800 ? [`${localSrc(img, 1600)} ${img.w}w`] : [])].join(", ");
  }
  const cap = Math.min(img.w, max);
  const widths = WIDTHS.filter((w) => w < cap);
  widths.push(cap);
  return widths.map((w) => `${ik(img.src, w)} ${w}w`).join(", ");
}

/** 分享預覽圖（Facebook、LINE）：1200×630，ImageKit 自動找主體裁切；本機圖用 1600 那張的絕對網址 */
export function ogImage(img: Img): string {
  if (isLocal(img.src)) return `${DEPLOY_URL}${img.src.replace(/\.webp$/, "-1600.webp")}`;
  if (!img.src.includes("ik.imagekit.io")) return img.src;
  const [base, query = ""] = img.src.split("?");
  const params = query.split("&").filter((p) => p && !p.startsWith("tr="));
  params.unshift("tr=w-1200,h-630,fo-auto");
  return `${base}?${params.join("&")}`;
}
