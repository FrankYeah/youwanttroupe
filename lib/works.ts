import type { CategoryKey, SubKey, Work } from "./types";
import { categories } from "@/content/categories";
import { works as originalLocal } from "@/content/works/original-local";
import { works as originalYouth } from "@/content/works/original-youth";
import { works as originalFamily } from "@/content/works/original-family";
import { works as activity } from "@/content/works/activity";
import { works as educationChild } from "@/content/works/education-child";
import { works as educationYouth } from "@/content/works/education-youth";
import { works as educationCommunity } from "@/content/works/education-community";
import { works as educationWorkshop } from "@/content/works/education-workshop";

const bySub: Record<string, Work[]> = {
  "original/local": originalLocal,
  "original/youth": originalYouth,
  "original/family": originalFamily,
  "activity/events": activity,
  "education/child": educationChild,
  "education/youth": educationYouth,
  "education/community": educationCommunity,
  "education/workshop": educationWorkshop,
};

/** 照分類設定的順序排好的全部作品 */
export const allWorks: Work[] = categories.flatMap((c) => c.subs.flatMap((s) => bySub[`${c.key}/${s.key}`] ?? []));

// 資料檢查：有錯就讓建置直接失敗，不要等到上線才發現某一頁壞掉
function validate(list: Work[]) {
  const errors: string[] = [];
  const seen = new Set<string>();
  const thisYear = new Date().getFullYear();
  for (const w of list) {
    const id = `${w.category}/${w.slug}`;
    if (seen.has(id)) errors.push(`網址代稱重複：${id}`);
    seen.add(id);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(w.slug)) errors.push(`網址代稱只能用小寫英文、數字與連字號：${id}`);
    if (!w.title.trim()) errors.push(`沒有標題：${id}`);
    for (const y of w.years) if (y < 1990 || y > thisYear + 1) errors.push(`年份不合理：${id} ${y}`);
    if (w.years.some((y, i) => i > 0 && y < w.years[i - 1])) errors.push(`年份要由小到大排：${id}`);
    for (const img of [w.cover, ...(w.hero ? [w.hero] : []), ...w.photos]) {
      if (!img.src.startsWith("https://") || !(img.w > 0) || !(img.h > 0)) errors.push(`圖片缺網址或尺寸：${id} ${img.src}`);
    }
    for (const v of w.videos ?? []) {
      if (!/youtube\.com\/watch\?v=|facebook\.com\/.+\/videos\//.test(v)) errors.push(`影片網址要是 YouTube 或 Facebook 影片頁：${id} ${v}`);
    }
  }
  if (errors.length) throw new Error(`作品資料有 ${errors.length} 個問題：\n${errors.join("\n")}`);
}
validate(allWorks);

export function worksIn(category: CategoryKey, sub?: SubKey): Work[] {
  return allWorks.filter((w) => w.category === category && (!sub || w.sub === sub));
}

export function getWork(category: string, slug: string): Work | undefined {
  return allWorks.find((w) => w.category === category && w.slug === slug);
}

export function workHref(w: Pick<Work, "category" | "slug">): string {
  return `/works/${w.category}/${w.slug}/`;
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

/** 最近的作品：依最近一次演出的年份，同年照列表順序 */
export function latestWorks(n: number, filter?: (w: Work) => boolean): Work[] {
  const list = filter ? allWorks.filter(filter) : allWorks;
  return list
    .map((w, i) => ({ w, i }))
    .sort((a, b) => latestYear(b.w) - latestYear(a.w) || a.i - b.i)
    .slice(0, n)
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
