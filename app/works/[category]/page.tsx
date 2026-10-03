import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getCategory } from "@/content/categories";
import { worksIn } from "@/lib/works";
import { PageTitle } from "@/components/ui/PageTitle";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { WorkCard } from "@/components/works/WorkCard";

type Params = { category: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return categories.map((c) => ({ category: c.key }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const c = getCategory((await params).category);
  if (!c) return {};
  return { title: c.label, description: c.intro, alternates: { canonical: `/works/${c.key}/` } };
}

export default async function CategoryPage({ params }: { params: Promise<Params> }) {
  const c = getCategory((await params).category);
  if (!c) notFound();
  const multi = c.subs.length > 1;
  const others = categories.filter((x) => x.key !== c.key);

  return (
    <>
      <div className="wrap pt-8 lg:pt-10">
        <Breadcrumb items={[{ label: "慾望作品", href: "/works/" }, { label: c.label }]} />
      </div>
      <div className="-mt-6 lg:-mt-8">
        <PageTitle title={c.label} en={c.en}>
          <p>{c.intro}</p>
        </PageTitle>
      </div>

      {/* 子分類跳轉列：捲動時貼在頁首下面（舊站每個子分類是一頁，要回上一層再點） */}
      {multi && (
        <nav aria-label={`${c.label}的分類`} className="sticky top-(--header-h) z-30 border-y border-line bg-plate/95">
          <ul className="wrap flex gap-6 overflow-x-auto py-3 whitespace-nowrap">
            {c.subs.map((s) => (
              <li key={s.key}>
                <a href={`#${s.key}`} className="flex items-baseline gap-2 font-bold hover:text-peach">
                  {s.label}
                  <span className="font-num text-lg text-flame">{worksIn(c.key, s.key).length}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {c.subs.map((s) => {
        const list = worksIn(c.key, s.key);
        return (
          <section key={s.key} id={s.key} className="wrap mt-14 scroll-mt-16 lg:mt-20" aria-labelledby={multi ? `sub-${s.key}` : undefined}>
            {multi && (
              <h2 id={`sub-${s.key}`} className="flex items-baseline gap-3 border-b border-line pb-4 font-display text-[clamp(1.6rem,3vw,2.25rem)] font-black">
                {s.label}
                <span className="font-num text-[0.6em] font-bold text-flame">{list.length}</span>
              </h2>
            )}
            <ul className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((w, i) => (
                <li key={w.slug}>
                  <WorkCard work={w} priority={i < 3 && s.key === c.subs[0].key} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <nav aria-label="其他分類" className="wrap mt-24 border-t border-line pt-8">
        <p className="text-sm text-ash">其他分類</p>
        <ul className="mt-3 flex flex-wrap gap-x-10 gap-y-3">
          {others.map((o) => (
            <li key={o.key}>
              <Link href={`/works/${o.key}/`} className="font-display text-2xl font-black hover:text-peach">
                {o.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
