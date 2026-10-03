import Link from "next/link";
import { categories } from "@/content/categories";
import { intro, timeline } from "@/content/site";
import { latestWorks, worksIn } from "@/lib/works";
import { Hero } from "@/components/home/Hero";
import { StoryVideo } from "@/components/home/StoryVideo";
import { Picture } from "@/components/ui/Picture";
import { SectionTitle } from "@/components/ui/PageTitle";
import { WorkCard } from "@/components/works/WorkCard";
import { Timeline } from "@/components/site/Timeline";
import { ContactLinks, SocialLinks } from "@/components/site/ContactLinks";
import { OrganizationJsonLd } from "@/components/site/JsonLd";

const moreLink = "inline-flex items-center gap-2 border-b-2 border-flame pb-1 text-base font-bold hover:text-peach";

export default function Home() {
  const latest = latestWorks(6);
  return (
    <>
      <OrganizationJsonLd />
      <Hero />

      {/* 劇團歷程短片（2026-10-03 Frank 定案放開場下面）：捲到才載入、靜音自動播放，桌機橫式、手機直式 */}
      <section className="wrap mt-20 lg:mt-28" aria-labelledby="story">
        <SectionTitle id="story" title="一分鐘認識慾望" en="Story" />
        <div className="mt-8">
          <StoryVideo />
        </div>
      </section>

      {/* 簡介第一段 */}
      <section className="wrap mt-20 grid gap-8 lg:mt-28 lg:grid-cols-12">
        <p className="font-display text-[clamp(1.3rem,2.4vw,1.85rem)] leading-[1.75] font-bold lg:col-span-9">{intro[0]}</p>
        <div className="lg:col-span-3 lg:flex lg:items-end lg:justify-end">
          <Link href="/about/" className={moreLink}>
            認識慾望
          </Link>
        </div>
      </section>

      {/* 三大分類：舊站要點兩層、按鈕上沒有任何說明，這裡一次列出說明、數量與代表照片 */}
      <section className="wrap mt-24 lg:mt-32" aria-labelledby="works-index">
        <SectionTitle id="works-index" title="慾望作品" en="Works" />
        <ul className="mt-8 border-t border-line">
          {categories.map((c) => {
            const count = worksIn(c.key).length;
            const thumbs = latestWorks(3, (w) => w.category === c.key);
            return (
              <li key={c.key} className="border-b border-line">
                <Link href={`/works/${c.key}/`} className="group grid gap-5 py-8 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-10">
                  <div className="lg:col-span-3">
                    <p className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-tight font-black transition-colors group-hover:text-peach">{c.label}</p>
                    <p className="font-num text-lg font-semibold tracking-wide text-ash">{c.en}</p>
                  </div>
                  <div className="narrow-col lg:col-span-4">
                    <p className="leading-relaxed text-ash">{c.intro}</p>
                    <p className="mt-2 font-bold">
                      <span className="font-num text-2xl text-flame">{count}</span> 個作品
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-2 lg:col-span-5">
                    {thumbs.map((w) => (
                      <div key={w.slug} className="aspect-[4/3] overflow-hidden bg-plate-2">
                        <Picture img={w.cover} alt="" sizes="(min-width: 1024px) 13vw, 30vw" max={540} className="size-full object-cover" />
                      </div>
                    ))}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="wrap mt-24 lg:mt-32" aria-labelledby="latest">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle id="latest" title="近期作品" en="Latest" />
          <Link href="/works/" className={moreLink}>
            看全部作品
          </Link>
        </div>
        <ul className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((w) => (
            <li key={`${w.category}/${w.slug}`}>
              <WorkCard work={w} showCategory />
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap mt-24 lg:mt-32" aria-labelledby="timeline-teaser">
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

      <section className="wrap mt-24 lg:mt-32" aria-labelledby="contact-home">
        <div className="grid gap-10 border-t-4 border-flame pt-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionTitle id="contact-home" title="聯絡慾望" en="Contact" />
            <p className="mt-4 text-lg leading-relaxed text-ash">演出邀約、課程合作，歡迎來電或來信。</p>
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
