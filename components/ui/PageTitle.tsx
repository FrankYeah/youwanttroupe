import type { ReactNode } from "react";
import { Bi } from "./Bi";

/** 內頁標題：中文粗體＋英文窄體小字（沿用舊站「慾望作品｜Works」的中英並列）。2026-12 字級收小，留白加大 */
export function PageTitle({ title, en, children }: { title: string; en: string; children?: ReactNode }) {
  return (
    <div className="wrap pt-14 pb-12 lg:pt-24 lg:pb-16">
      <p className="zh-only font-num text-sm font-semibold tracking-wide text-flame">{en}</p>
      <h1 className="title-keep mt-3 font-display text-[clamp(2rem,4vw,3rem)] leading-[1.2] font-black">
        <Bi zh={title} en={en} />
      </h1>
      {children && <div className="mt-5 max-w-2xl text-base leading-relaxed text-ash sm:text-[1.0625rem]">{children}</div>}
    </div>
  );
}

/** 區塊標題 */
export function SectionTitle({ title, en, id }: { title: string; en?: string; id?: string }) {
  return (
    <div>
      {en && <p className="font-num text-[0.8125rem] font-semibold tracking-wide text-flame">{en}</p>}
      <h2 id={id} className={`title-keep font-display text-[clamp(1.5rem,2.6vw,2rem)] leading-tight font-black ${en ? "mt-2" : ""}`}>
        {title}
      </h2>
    </div>
  );
}
