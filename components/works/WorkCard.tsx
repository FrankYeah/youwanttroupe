import Link from "next/link";
import type { Work } from "@/lib/types";
import { workHref, yearLabel } from "@/lib/works";
import { subLabel, getCategory } from "@/content/categories";
import { Picture } from "@/components/ui/Picture";

/** 作品卡：照片在上、年份與標題在下（舊站把標題疊在照片上、桌機要滑過才看得到，這裡一律直接顯示） */
export function WorkCard({ work, showCategory = false, priority = false }: { work: Work; showCategory?: boolean; priority?: boolean }) {
  const year = yearLabel(work);
  const where = showCategory
    ? [getCategory(work.category)?.label, work.category === "activity" ? "" : subLabel(work.category, work.sub)].filter(Boolean).join("／")
    : "";
  return (
    <Link href={workHref(work)} className="group block">
      <div className="aspect-[4/3] overflow-hidden bg-plate-2">
        <Picture
          img={work.cover}
          alt=""
          sizes="(min-width: 1280px) 400px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
          max={1280}
          priority={priority}
          className="size-full object-cover object-[center_30%]"
        />
      </div>
      <div className="narrow-col mt-3">
        {(year || where) && (
          <p className="flex flex-wrap items-baseline gap-x-3 text-sm text-ash">
            {year && <span className="font-num text-lg font-bold tracking-wide text-flame">{year}</span>}
            {where && <span>{where}</span>}
          </p>
        )}
        {work.kicker && <p className="mt-0.5 text-sm text-ash">{work.kicker}</p>}
        <h3 className="title-keep mt-0.5 font-display text-lg leading-snug font-bold transition-colors group-hover:text-peach">{work.title}</h3>
        {work.byline && <p className="mt-0.5 text-sm text-ash">{work.byline}</p>}
      </div>
    </Link>
  );
}
