import { existsSync } from "node:fs";
import { join } from "node:path";
import type { CategoryKey, Tag, Work } from "./types";
import { categories, tags as tagDefs } from "@/content/categories";
import { works as original } from "@/content/works/original";
import { works as showcase } from "@/content/works/showcase";
import { works as education } from "@/content/works/education";
import { works as brand } from "@/content/works/brand";

const byCategory: Record<CategoryKey, Work[]> = {
  original,
  showcase,
  education,
  brand,
};

/** 照分類順序排好的全部作品（各分類內照資料檔的順序，越新越前面） */
export const allWorks: Work[] = categories.flatMap((c) => byCategory[c.key]);

// 資料檢查：有錯就讓建置直接失敗，不要等到上線才發現某一頁壞掉
function validate(list: Work[]) {
  const errors: string[] = [];
  const seen = new Set<string>();
  const reserved = new Set<string>(categories.map((c) => c.key));
  const tagNames = new Set<string>(tagDefs.map((t) => t.name));
  const thisYear = new Date().getFullYear();
  for (const w of list) {
    const id = w.slug;
    if (seen.has(id)) errors.push(`網址代稱重複：${id}`);
    seen.add(id);
    if (reserved.has(id)) errors.push(`網址代稱不能跟分類同名：${id}`);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(w.slug)) errors.push(`網址代稱只能用小寫英文、數字與連字號：${id}`);
    if (!w.title.trim()) errors.push(`沒有標題：${id}`);
    if (!w.tags.length) errors.push(`至少要有一個標籤：${id}`);
    for (const t of w.tags) if (!tagNames.has(t)) errors.push(`沒有這個標籤：${id} ${t}（標籤定義在 content/categories.ts）`);
    if (new Set(w.tags).size !== w.tags.length) errors.push(`標籤重複：${id}`);
    for (const y of w.years) if (y < 1990 || y > thisYear + 1) errors.push(`年份不合理：${id} ${y}`);
    if (w.years.some((y, i) => i > 0 && y < w.years[i - 1])) errors.push(`年份要由小到大排：${id}`);
    for (const img of [w.cover, ...(w.hero ? [w.hero] : []), ...w.photos]) {
      if (!(img.w > 0) || !(img.h > 0)) errors.push(`圖片缺尺寸：${id} ${img.src}`);
      if (img.src.startsWith("/photos/")) {
        // 本機圖：public/photos/<作品>/<編號>-800.webp 與 -1600.webp 兩個尺寸都要在
        for (const size of [800, 1600]) {
          const f = join(process.cwd(), "public", img.src.replace(/\.webp$/, `-${size}.webp`));
          if (!existsSync(f)) errors.push(`本機圖片不存在：${id} ${f}`);
        }
      } else if (!img.src.startsWith("https://")) errors.push(`圖片網址要是 https:// 或 /photos/ 開頭：${id} ${img.src}`);
    }
    for (const v of w.videos ?? []) {
      if (!/youtube\.com\/watch\?v=|facebook\.com\/.+\/videos\//.test(v)) errors.push(`影片網址要是 YouTube 或 Facebook 影片頁：${id} ${v}`);
    }
  }
  if (errors.length) throw new Error(`作品資料有 ${errors.length} 個問題：\n${errors.join("\n")}`);
}
validate(allWorks);

export function worksIn(category: CategoryKey): Work[] {
  return byCategory[category];
}

export function getWork(slug: string): Work | undefined {
  return allWorks.find((w) => w.slug === slug);
}

export function workHref(w: Pick<Work, "slug">): string {
  return `/works/${w.slug}/`;
}

/** 標籤篩選的網址：/works/?tag=舞台劇（在某個分類頁裡就留在那個分類） */
export function tagHref(tag: Tag, category?: CategoryKey): string {
  return `/works/${category ? `${category}/` : ""}?tag=${encodeURIComponent(tag)}`;
}

/** 卡片上的年份：一年就一個數字，多年就是區間（2016-2018） */
export function yearLabel(w: Pick<Work, "years">): string {
  const ys = w.years;
  if (!ys.length) return "";
  if (ys.length === 1) return String(ys[0]);
  return `${ys[0]}-${ys[ys.length - 1]}`;
}

export function latestYear(w: Pick<Work, "years">): number {
  return w.years.length ? w.years[w.years.length - 1] : 0;
}

/** 全部作品照最近一次演出的年份排（同年照各分類的列表順序） */
export function byLatest(list: Work[]): Work[] {
  return list
    .map((w, i) => ({ w, i }))
    .sort((a, b) => latestYear(b.w) - latestYear(a.w) || a.i - b.i)
    .map((x) => x.w);
}

/** 同一個分類裡的上一個、下一個作品（照列表順序） */
export function neighbors(w: Work): { prev?: Work; next?: Work } {
  const list = worksIn(w.category);
  const i = list.findIndex((x) => x.slug === w.slug);
  return { prev: list[i - 1], next: list[i + 1] };
}

/** 給 <title> 與分享預覽用的純文字標題 */
export function plainTitle(w: Work): string {
  return [w.kicker, w.title].filter(Boolean).join(" ");
}

/** 一個分類裡實際用到的標籤（照標籤定義的順序） */
export function tagsUsedIn(list: Work[]): Tag[] {
  const used = new Set(list.flatMap((w) => w.tags));
  return tagDefs.map((t) => t.name).filter((t) => used.has(t));
}
