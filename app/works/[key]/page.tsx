import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategory } from "@/content/categories";
import { allWorks, getWork, plainTitle, workHref } from "@/lib/works";
import { ogImage } from "@/lib/ik";
import { parseBlocks } from "@/lib/text";
import { WorksIndex } from "@/components/works/WorksIndex";
import { WorkDetail } from "@/components/works/WorkDetail";

// /works/<key>/ 同時是分類頁（original、showcase、education、brand）與作品頁（作品的網址代稱）。
// 作品網址不帶分類，作品日後換分類時網址不會變；代稱不能跟分類同名（lib/works.ts 會擋）。

type Params = { key: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return [...categories.map((c) => ({ key: c.key })), ...allWorks.map((w) => ({ key: w.slug }))];
}

/** 分享預覽的描述：簡介第一段，太長就截斷 */
function summary(about: string): string {
  const first = parseBlocks(about).find((b) => b.kind === "para");
  const text = first && first.kind === "para" ? first.lines.join("") : "";
  const chars = Array.from(text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"));
  return chars.length > 110 ? `${chars.slice(0, 108).join("")}…` : chars.join("");
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { key } = await params;
  const c = getCategory(key);
  if (c)
    return {
      title: c.label,
      description: c.intro,
      alternates: { canonical: `/works/${c.key}/` },
    };
  const w = getWork(key);
  if (!w) return {};
  const title = plainTitle(w);
  return {
    title,
    description: summary(w.about) || undefined,
    alternates: { canonical: workHref(w) },
    openGraph: {
      title,
      images: [{ url: ogImage(w.hero ?? w.cover), width: 1200, height: 630 }],
    },
  };
}

export default async function WorksKeyPage({ params }: { params: Promise<Params> }) {
  const { key } = await params;
  const c = getCategory(key);
  if (c) return <WorksIndex category={c} />;
  const w = getWork(key);
  if (!w) notFound();
  return <WorkDetail work={w} />;
}
