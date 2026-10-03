import type { CategoryKey, SubKey } from "@/lib/types";

// 作品分類。分類名稱照舊站；intro 是新站加的一句說明，改寫自舊站首頁簡介（不是原句，列在 00-plan/MIGRATION-PLAN.md「新加的文字」給客戶確認）。
export type Category = {
  key: CategoryKey;
  label: string;
  en: string;
  intro: string;
  subs: { key: SubKey; label: string }[];
};

export const categories: Category[] = [
  {
    key: "original",
    label: "原創作品",
    en: "Original Works",
    intro: "結合地方文化的原創作品，以田野調查方法採集編創。",
    subs: [
      { key: "local", label: "在地作品" },
      { key: "youth", label: "青少年作品" },
      { key: "family", label: "親子作品" },
    ],
  },
  {
    key: "activity",
    label: "活動演出",
    en: "Events",
    intro: "環境劇場、移動式走讀、聲音劇場、實境解謎，各種形式的演出都在狩獵範圍。",
    subs: [{ key: "events", label: "活動演出" }],
  },
  {
    key: "education",
    label: "戲劇培育",
    en: "Drama Education",
    intro: "長期耕耘推廣戲劇，在兒童、青少年、社區各年齡層都有教育行動。",
    subs: [
      { key: "workshop", label: "戲劇工作坊" },
      { key: "youth", label: "青少年" },
      { key: "child", label: "兒童戲劇營" },
      { key: "community", label: "社區推廣" },
    ],
  },
];

export function getCategory(key: string): Category | undefined {
  return categories.find((c) => c.key === key);
}

export function subLabel(category: CategoryKey, sub: SubKey): string {
  return getCategory(category)?.subs.find((s) => s.key === sub)?.label ?? "";
}
