import Link from "next/link";
import type { Work } from "@/lib/types";
import { getCategory, getTag } from "@/content/categories";
import { Bi } from "@/components/ui/Bi";
import { Glossed } from "@/components/ui/Glossed";
import { neighbors, plainTitle, tagHref, workHref, yearLabel } from "@/lib/works";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Picture } from "@/components/ui/Picture";
import { RichText } from "@/components/ui/RichText";
import { SectionTitle } from "@/components/ui/PageTitle";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";
import { IconChevron } from "@/components/site/icons";
import { Ticket } from "./Ticket";
import { Gallery } from "./Gallery";
import { VideoEmbed } from "./VideoEmbed";

const STAGE_TAGS = new Set(["舞台劇", "兒童劇", "讀劇演出"]);

/** 作品頁：標題、主圖、演出歷程（票根）、簡介與名單、影片、照片、同分類的上一個／下一個 */
export function WorkDetail({ work: w }: { work: Work }) {
  const c = getCategory(w.category)!;
  const { prev, next } = neighbors(w);
  const year = yearLabel(w);
  const fullTitle = plainTitle(w);
  const hero = w.hero ?? w.cover;
  const photoTitle = w.tags.some((t) => STAGE_TAGS.has(t)) ? "劇照" : "活動照片";

  return (
    <article>
      <BreadcrumbJsonLd
        items={[
          { name: "慾望作品", path: "/works/" },
          { name: c.label, path: `/works/${c.key}/` },
          { name: fullTitle, path: workHref(w) },
        ]}
      />

      <header className="wrap pt-8 lg:pt-10">
        <Breadcrumb
          items={[
            { label: "慾望作品", href: "/works/" },
            { label: c.label, href: `/works/${c.key}/` },
          ]}
        />
        <div className="mt-10 max-w-4xl lg:mt-14">
          {year && (
            <p className="font-num text-xl font-semibold tracking-wide text-flame" aria-label={`年份 ${year}`}>
              {year}
            </p>
          )}
          {w.kicker && <p className="mt-2 text-base text-ash"><Glossed text={w.kicker} /></p>}
          <h1 className="title-keep mt-1 font-display text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.25] font-black"><Glossed text={w.title} /></h1>
          {w.byline && <p className="mt-3 text-base text-ash"><Glossed text={w.byline} /></p>}
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="作品標籤">
            {w.tags.map((t) => (
              <li key={t}>
                <Link href={tagHref(t)} className="block border border-line px-3 py-1 text-sm text-paper/90 transition-colors hover:border-flame hover:text-peach">
                  <Bi zh={t} en={getTag(t)!.en} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </header>

      {/* 主圖：照原比例完整顯示（直式海報不裁切） */}
      <figure className="wrap mt-10 lg:mt-14">
        <div className="flex justify-center bg-plate-2">
          <Picture img={hero} alt={`${fullTitle} 主視覺`} priority sizes="(min-width: 1280px) 1216px, 100vw" className="max-h-[82vh] w-auto object-contain" />
        </div>
      </figure>

      <div className="wrap mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
        {w.schedule && (
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <Ticket title={w.scheduleTitle ?? "演出歷程"} schedule={w.schedule} workTitle={fullTitle} />
            </div>
          </aside>
        )}
        <div className={`${w.schedule ? "lg:col-span-8" : "lg:col-span-9"} max-w-[42em] text-[1rem] leading-[1.95]`}>
          <RichText text={w.about} />
          {w.columns && w.columns.length > 0 && (
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {w.columns.map((col) => (
                <div key={col} className="border-t border-line pt-4 text-[0.9375rem] leading-relaxed whitespace-pre-line">
                  {col}
                </div>
              ))}
            </div>
          )}
          {w.aboutAfter && <RichText text={w.aboutAfter} className="mt-8" />}
        </div>
      </div>

      {w.videos && w.videos.length > 0 && (
        <section className="wrap mt-24 lg:mt-32" aria-labelledby="videos">
          <SectionTitle id="videos" title={w.videoTitle ?? "精彩回顧"} />
          <div className={`mt-8 grid gap-6 ${w.videos.length > 1 ? "md:grid-cols-2" : "max-w-4xl"}`}>
            {w.videos.map((v, i) => (
              <VideoEmbed key={v} url={v} title={w.videos!.length > 1 ? `${fullTitle} 影片 ${i + 1}` : `${fullTitle} 影片`} />
            ))}
          </div>
        </section>
      )}

      {w.photos.length > 0 && (
        <section className="wrap mt-24 lg:mt-32" aria-labelledby="photos">
          <SectionTitle id="photos" title={photoTitle} />
          <div className="mt-8">
            <Gallery photos={w.photos} title={fullTitle} />
          </div>
        </section>
      )}

      {/* 上一個／下一個：同一個分類裡照列表順序 */}
      <nav aria-label="其他作品" className="wrap mt-28 border-t border-line pt-8">
        <div className="grid gap-6 sm:grid-cols-2">
          {prev ? (
            <Link href={workHref(prev)} className="group block">
              <span className="flex items-center gap-1 text-sm text-ash">
                <IconChevron dir="left" className="size-4" />
                上一個
              </span>
              <span className="title-keep mt-1 block text-base leading-snug font-bold group-hover:text-peach"><Glossed text={plainTitle(prev)} /></span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={workHref(next)} className="group block sm:text-right">
              <span className="flex items-center gap-1 text-sm text-ash sm:justify-end">
                下一個
                <IconChevron className="size-4" />
              </span>
              <span className="title-keep mt-1 block text-base leading-snug font-bold group-hover:text-peach"><Glossed text={plainTitle(next)} /></span>
            </Link>
          )}
        </div>
        <Link href={`/works/${c.key}/`} className="mt-10 inline-flex items-center gap-2 border-b border-flame pb-1 font-bold hover:text-peach">
          回到{c.label}列表
        </Link>
      </nav>
    </article>
  );
}
