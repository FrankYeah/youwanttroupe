import Link from "next/link";
import type { Work } from "@/lib/types";
import { workHref, yearLabel } from "@/lib/works";
import { getCategory } from "@/content/categories";
import { Picture } from "@/components/ui/Picture";
import { Bi } from "@/components/ui/Bi";
import { Glossed } from "@/components/ui/Glossed";

/** 作品卡：照片在上、年份與標題在下（舊站把標題疊在照片上、桌機要滑過才看得到，這裡一律直接顯示） */
export function WorkCard({ work, showCategory = false, priority = false }: { work: Work; showCategory?: boolean; priority?: boolean }) {
  const year = yearLabel(work);
  const cat = showCategory ? getCategory(work.category) : undefined;
  return (
    <Link href={workHref(work)} className="group block">
      <div className="aspect-[3/2] overflow-hidden bg-plate-2">
        <Picture
          img={work.cover}
          alt=""
          sizes="(min-width: 1280px) 400px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
          max={1280}
          priority={priority}
          className="size-full object-cover object-[center_30%] transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>
      <div className="narrow-col mt-4">
        {(year || cat) && (
          <p className="flex flex-wrap items-baseline gap-x-3 text-[0.8125rem] tracking-wide text-ash">
            {year && <span className="font-num text-[0.9375rem] font-semibold">{year}</span>}
            {cat && (
              <span>
                <Bi zh={cat.label} en={cat.en} />
              </span>
            )}
          </p>
        )}
        {work.kicker && <p className="mt-1 text-[0.8125rem] text-ash"><Glossed text={work.kicker} /></p>}
        <h3 className="title-keep mt-1 text-[1.0625rem] leading-snug font-bold transition-colors group-hover:text-peach"><Glossed text={work.title} /></h3>
        {work.byline && <p className="mt-1 text-[0.8125rem] text-ash"><Glossed text={work.byline} /></p>}
      </div>
    </Link>
  );
}
