import type { Metadata } from "next";
import Link from "next/link";
import { timeline } from "@/content/site";
import { featured } from "@/content/home";
import { getCategory } from "@/content/categories";
import { getWork, workHref, yearLabel } from "@/lib/works";
import type { Work } from "@/lib/types";
import { Hero } from "@/components/home/Hero";
import { StoryVideo } from "@/components/home/StoryVideo";
import { Picture } from "@/components/ui/Picture";
import { Glossed } from "@/components/ui/Glossed";
import { SectionTitle } from "@/components/ui/PageTitle";
import { Timeline } from "@/components/site/Timeline";
import { ContactLinks, SocialLinks } from "@/components/site/ContactLinks";
import { OrganizationJsonLd } from "@/components/site/JsonLd";

// 標題、描述用 layout 的預設；這裡只宣告標準網址，/index.html 才不會被 Google 當成另一個首頁
export const metadata: Metadata = { alternates: { canonical: "/" } };

// 首頁五個區塊（2026-12-16 劇團定案）：主視覺、一分鐘認識慾望、精選代表作、慾望年表摘要、聯絡合作。
// 原本的「慾望作品」（分類與作品數字）與「近期作品」兩區拿掉，由精選代表作取代；作品數字也一併拿掉。

const moreLink = "inline-flex items-center gap-2 border-b border-flame pb-1 font-bold transition-colors hover:text-peach";

function featuredWorks(): Work[] {
  return featured.map((slug) => {
    const w = getWork(slug);
    if (!w) throw new Error(`首頁精選代表作找不到作品：${slug}（content/home.ts 的 featured）`);
    return w;
  });
}

/** 精選代表作：第一件放大，其餘兩欄 */
function FeaturedCard({ work: w, lead = false }: { work: Work; lead?: boolean }) {
  const c = getCategory(w.category);
  return (
    <Link href={workHref(w)} className={`group block ${lead ? "lg:grid lg:grid-cols-12 lg:items-end lg:gap-10" : ""}`}>
      <div className={`overflow-hidden bg-plate-2 ${lead ? "aspect-[16/10] lg:col-span-8" : "aspect-[3/2]"}`}>
        <Picture
          img={w.cover}
          alt=""
          sizes={lead ? "(min-width: 1024px) 60vw, 92vw" : "(min-width: 1024px) 45vw, 92vw"}
          max={lead ? 1600 : 1280}
          className="size-full object-cover object-[center_30%] transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>
      <div className={`narrow-col mt-4 ${lead ? "lg:col-span-4 lg:mt-0 lg:pb-2" : ""}`}>
        <p className="flex flex-wrap items-baseline gap-x-3 text-[0.8125rem] tracking-wide text-ash">
          <span className="font-num text-[0.9375rem] font-semibold">{yearLabel(w)}</span>
          <span>{c?.label}</span>
        </p>
        {w.kicker && <p className="mt-1 text-[0.8125rem] text-ash"><Glossed text={w.kicker} /></p>}
        <h3 className={`title-keep mt-1 leading-snug font-bold transition-colors group-hover:text-peach ${lead ? "text-[clamp(1.25rem,2vw,1.625rem)]" : "text-[1.0625rem]"}`}><Glossed text={w.title} /></h3>
        {w.byline && <p className="mt-1 text-[0.8125rem] text-ash"><Glossed text={w.byline} /></p>}
        <p className="mt-3 flex flex-wrap gap-x-2 text-[0.8125rem] text-ash">
          {w.tags.map((t) => (
            <span key={t}>#{t}</span>
          ))}
        </p>
      </div>
    </Link>
  );
}

export default function Home() {
  const [lead, ...rest] = featuredWorks();
  return (
    <>
      <OrganizationJsonLd />
      <Hero />

      {/* 劇團歷程短片（2026-10-03 Frank 定案放開場下面）：捲到才載入、靜音自動播放，桌機橫式、手機直式 */}
      <section className="wrap mt-24 lg:mt-36" aria-labelledby="story">
        <SectionTitle id="story" title="一分鐘認識慾望" en="Story" />
        <div className="mt-8">
          <StoryVideo />
        </div>
      </section>

      <section className="wrap mt-28 lg:mt-40" aria-labelledby="featured">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle id="featured" title="精選代表作" en="Selected Works" />
          <Link href="/works/" className={moreLink}>
            瀏覽全部作品
          </Link>
        </div>
        <div className="mt-10">
          <FeaturedCard work={lead} lead />
        </div>
        {/* 剩下的件數是 3 的倍數才排 3 欄，不然桌機會有一件孤單排在最後一列（2026-12-19 精選改成 5 件，剩 4 件排 2×2） */}
        <ul className={`mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-20 ${rest.length % 3 === 0 ? "lg:grid-cols-3" : ""}`}>
          {rest.map((w) => (
            <li key={w.slug}>
              <FeaturedCard work={w} />
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap mt-28 lg:mt-40" aria-labelledby="timeline-teaser">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle id="timeline-teaser" title="慾望年表" en="Since 2004" />
          <Link href="/about/#timeline" className={moreLink}>
            看完整年表
          </Link>
        </div>
        <div className="mt-8">
          <Timeline entries={timeline.slice(0, 2)} />
        </div>
      </section>

      <section className="wrap mt-28 lg:mt-40" aria-labelledby="contact-home">
        <div className="grid gap-10 border-t border-line pt-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionTitle id="contact-home" title="聯絡合作" en="Contact" />
            <p className="mt-4 leading-relaxed text-ash">節目邀演、委託製作、課程與工作坊合作，歡迎來電或來信。</p>
          </div>
          <div className="space-y-8 lg:col-span-7">
            <ContactLinks />
            <SocialLinks />
          </div>
        </div>
      </section>
    </>
  );
}
