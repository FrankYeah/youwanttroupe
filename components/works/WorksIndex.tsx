import Link from "next/link";
import type { Category } from "@/content/categories";
import { allTagsIntro, categories, getTag } from "@/content/categories";
import { allWorks, byLatest, tagsUsedIn, worksIn } from "@/lib/works";
import { PageTitle } from "@/components/ui/PageTitle";
import { WorkCard } from "./WorkCard";
import { WorksBrowser } from "./WorksBrowser";
import { Bi } from "@/components/ui/Bi";

/**
 * 作品列表：/works/（全部作品）與 /works/<分類>/ 共用。
 * 上面一排是四大業務分類（各自一頁，網址可分享），下面一排是這一頁用得到的標籤（在頁面裡篩選）。
 */
export function WorksIndex({ category }: { category?: Category }) {
  const list = category ? worksIn(category.key) : byLatest(allWorks);
  const tags = tagsUsedIn(list).map((name) => ({
    name,
    en: getTag(name)!.en,
    intro: getTag(name)!.intro,
  }));
  const tabs = [
    { href: "/works/", label: "全部作品", en: "All Works", key: "" },
    ...categories.map((c) => ({
      href: `/works/${c.key}/`,
      label: c.label,
      en: c.en,
      key: c.key,
    })),
  ];

  return (
    <>
      <PageTitle title={category ? category.label : "慾望作品"} en={category ? category.en : "Works"}>
        {category && <p>{category.intro}</p>}
      </PageTitle>

      <nav aria-label="業務分類" className="border-y border-line">
        <ul className="wrap flex gap-7 overflow-x-auto whitespace-nowrap">
          {tabs.map((t) => {
            const current = (category?.key ?? "") === t.key;
            return (
              <li key={t.href}>
                <Link href={t.href} aria-current={current ? "page" : undefined} className="relative block py-4 font-bold text-ash transition-colors hover:text-paper aria-[current=page]:text-paper">
                  <Bi zh={t.label} en={t.en} />
                  {current && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-flame" aria-hidden="true" />}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="wrap mt-10">
        <WorksBrowser
          label={category ? category.label : "全部作品"}
          defaultIntro={allTagsIntro}
          tags={tags}
          items={list.map((w, i) => ({
            slug: w.slug,
            tags: w.tags,
            node: <WorkCard work={w} showCategory={!category} priority={i < 3} />,
          }))}
        />
      </div>
    </>
  );
}
