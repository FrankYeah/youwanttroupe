import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/content/categories";
import { latestWorks, worksIn } from "@/lib/works";
import { PageTitle } from "@/components/ui/PageTitle";
import { WorkCard } from "@/components/works/WorkCard";

export const metadata: Metadata = {
  title: "慾望作品",
  description: "慾望劇團的原創作品、活動演出與戲劇培育紀錄。",
  alternates: { canonical: "/works/" },
};

export default function WorksPage() {
  return (
    <>
      <PageTitle title="慾望作品" en="Works">
        <p>原創作品、活動演出、戲劇培育，三個分類各自收錄歷年的演出歷程、簡介、演職員與劇照。</p>
      </PageTitle>

      {/* 分類跳轉 */}
      <nav aria-label="作品分類" className="wrap">
        <ul className="flex flex-wrap gap-3">
          {categories.map((c) => (
            <li key={c.key}>
              <Link href={`/works/${c.key}/`} className="flex items-baseline gap-2 border-2 border-line px-5 py-2.5 font-bold transition-colors hover:border-flame hover:text-peach">
                {c.label}
                <span className="font-num text-lg text-flame">{worksIn(c.key).length}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {categories.map((c) => {
        const all = worksIn(c.key);
        const preview = latestWorks(6, (w) => w.category === c.key);
        return (
          <section key={c.key} className="wrap mt-20 lg:mt-28" aria-labelledby={`cat-${c.key}`}>
            <div className="grid gap-4 border-t-4 border-flame pt-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <h2 id={`cat-${c.key}`} className="flex flex-wrap items-baseline gap-x-3 font-display text-[clamp(2rem,4vw,3rem)] leading-tight font-black">
                  {c.label}
                  <span className="font-num text-[0.5em] font-bold tracking-wide text-flame">{c.en}</span>
                </h2>
                <p className="mt-3 max-w-2xl leading-relaxed text-ash">{c.intro}</p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <Link href={`/works/${c.key}/`} className="inline-flex items-center gap-2 border-b-2 border-flame pb-1 font-bold hover:text-peach">
                  看全部 {all.length} 個作品
                </Link>
              </div>
            </div>
            <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {preview.map((w) => (
                <li key={w.slug}>
                  <WorkCard work={w} showCategory={c.key !== "activity"} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
