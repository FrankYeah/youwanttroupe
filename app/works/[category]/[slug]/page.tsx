import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategory, subLabel } from "@/content/categories";
import { allWorks, getWork, neighbors, plainTitle, workHref, yearLabel } from "@/lib/works";
import { ogImage } from "@/lib/ik";
import { parseBlocks } from "@/lib/text";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Picture } from "@/components/ui/Picture";
import { RichText } from "@/components/ui/RichText";
import { SectionTitle } from "@/components/ui/PageTitle";
import { Ticket } from "@/components/works/Ticket";
import { Gallery } from "@/components/works/Gallery";
import { VideoEmbed } from "@/components/works/VideoEmbed";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";
import { IconChevron } from "@/components/site/icons";

type Params = { category: string; slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return allWorks.map((w) => ({ category: w.category, slug: w.slug }));
}

/** 分享預覽的描述：簡介第一段，太長就截斷 */
function summary(about: string): string {
  const first = parseBlocks(about).find((b) => b.kind === "para");
  const text = first && first.kind === "para" ? first.lines.join("") : "";
  const chars = Array.from(text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"));
  return chars.length > 110 ? `${chars.slice(0, 108).join("")}…` : chars.join("");
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category, slug } = await params;
  const w = getWork(category, slug);
  if (!w) return {};
  const title = plainTitle(w);
  return {
    title,
    description: summary(w.about) || undefined,
    alternates: { canonical: workHref(w) },
    openGraph: { title, images: [{ url: ogImage(w.hero ?? w.cover), width: 1200, height: 630 }] },
  };
}

export default async function WorkPage({ params }: { params: Promise<Params> }) {
  const { category, slug } = await params;
  const w = getWork(category, slug);
  if (!w) notFound();
  const c = getCategory(w.category)!;
  const sub = c.subs.length > 1 ? { label: subLabel(w.category, w.sub), href: `/works/${c.key}/#${w.sub}` } : undefined;
  const { prev, next } = neighbors(w);
  const year = yearLabel(w);
  const fullTitle = plainTitle(w);
  const hero = w.hero ?? w.cover;
  const photoTitle = w.category === "original" ? "劇照" : "活動照片";
  const crumbs = [{ label: "慾望作品", href: "/works/" }, { label: c.label, href: `/works/${c.key}/` }, ...(sub ? [sub] : [])];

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
        <Breadcrumb items={crumbs} />
        <div className="mt-8 grid gap-6 lg:mt-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-9">
            {w.kicker && <p className="text-lg font-bold text-ash">{w.kicker}</p>}
            <h1 className="title-keep mt-1 font-display text-[clamp(2.1rem,5vw,4rem)] leading-[1.15] font-black">{w.title}</h1>
            {w.byline && <p className="mt-3 text-lg text-ash">{w.byline}</p>}
          </div>
          {year && (
            <p
              className={`font-stencil leading-none whitespace-nowrap text-flame lg:col-span-3 lg:text-right ${year.length > 4 ? "text-[clamp(2.25rem,4vw,3.5rem)]" : "text-[clamp(2.75rem,6vw,5rem)]"}`}
              aria-label={`年份 ${year}`}
            >
              {year}
            </p>
          )}
        </div>
      </header>

      {/* 主圖：照原比例完整顯示（直式海報不裁切） */}
      <figure className="wrap mt-10 lg:mt-14">
        <div className="flex justify-center bg-plate-2">
          <Picture img={hero} alt={`${fullTitle} 主視覺`} priority sizes="(min-width: 1280px) 1216px, 100vw" className="max-h-[80vh] w-auto object-contain" />
        </div>
      </figure>

      <div className="wrap mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-16">
        {w.schedule && (
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <Ticket title={w.scheduleTitle ?? "演出歷程"} schedule={w.schedule} workTitle={fullTitle} />
            </div>
          </aside>
        )}
        <div className={`${w.schedule ? "lg:col-span-8" : "lg:col-span-9"} max-w-[46em] text-[1.0625rem] leading-[1.95]`}>
          <RichText text={w.about} />
          {w.columns && w.columns.length > 0 && (
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {w.columns.map((col) => (
                <div key={col} className="border-t-2 border-flame pt-4 text-[0.98rem] leading-relaxed whitespace-pre-line">
                  {col}
                </div>
              ))}
            </div>
          )}
          {w.aboutAfter && <RichText text={w.aboutAfter} className="mt-8" />}
        </div>
      </div>

      {w.videos && w.videos.length > 0 && (
        <section className="wrap mt-20 lg:mt-24" aria-labelledby="videos">
          <SectionTitle id="videos" title={w.videoTitle ?? "精彩回顧"} />
          <div className={`mt-8 grid gap-6 ${w.videos.length > 1 ? "md:grid-cols-2" : "max-w-4xl"}`}>
            {w.videos.map((v, i) => (
              <VideoEmbed key={v} url={v} title={w.videos!.length > 1 ? `${fullTitle} 影片 ${i + 1}` : `${fullTitle} 影片`} />
            ))}
          </div>
        </section>
      )}

      {w.photos.length > 0 && (
        <section className="wrap mt-20 lg:mt-24" aria-labelledby="photos">
          <div className="flex items-baseline gap-3">
            <SectionTitle id="photos" title={photoTitle} />
            <span className="font-num text-xl font-bold text-flame">{w.photos.length}</span>
          </div>
          <div className="mt-8">
            <Gallery photos={w.photos} title={fullTitle} />
          </div>
        </section>
      )}

      {/* 上一個／下一個：同一個分類裡照列表順序 */}
      <nav aria-label="其他作品" className="wrap mt-24 border-t border-line pt-8">
        <div className="grid gap-6 sm:grid-cols-2">
          {prev ? (
            <Link href={workHref(prev)} className="group block">
              <span className="flex items-center gap-1 text-sm text-ash">
                <IconChevron dir="left" className="size-4" />
                上一個
              </span>
              <span className="title-keep mt-1 block font-display text-lg leading-snug font-bold group-hover:text-peach">{plainTitle(prev)}</span>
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
              <span className="title-keep mt-1 block font-display text-lg leading-snug font-bold group-hover:text-peach">{plainTitle(next)}</span>
            </Link>
          )}
        </div>
        <Link href={`/works/${c.key}/${sub ? `#${w.sub}` : ""}`} className="mt-10 inline-flex items-center gap-2 border-b-2 border-flame pb-1 font-bold hover:text-peach">
          回到{c.label}列表
        </Link>
      </nav>
    </article>
  );
}
