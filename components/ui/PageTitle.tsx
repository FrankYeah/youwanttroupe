import type { ReactNode } from "react";

/** 內頁標題：中文大字＋英文窄體（沿用舊站「慾望作品｜Works」的中英並列） */
export function PageTitle({ title, en, children }: { title: string; en: string; children?: ReactNode }) {
  return (
    <div className="wrap pt-12 pb-10 lg:pt-20 lg:pb-14">
      <h1 className="title-keep flex flex-wrap items-baseline gap-x-4 gap-y-1 font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.1] font-black">
        {title}
        <span className="font-num text-[0.42em] font-bold tracking-wide text-flame">{en}</span>
      </h1>
      {children && <div className="mt-5 max-w-2xl text-lg leading-relaxed text-ash">{children}</div>}
    </div>
  );
}

/** 區塊標題 */
export function SectionTitle({ title, en, id }: { title: string; en?: string; id?: string }) {
  return (
    <h2 id={id} className="title-keep flex flex-wrap items-baseline gap-x-3 font-display text-[clamp(1.75rem,3.4vw,2.5rem)] leading-tight font-black">
      {title}
      {en && <span className="font-num text-[0.5em] font-bold tracking-wide text-flame">{en}</span>}
    </h2>
  );
}
