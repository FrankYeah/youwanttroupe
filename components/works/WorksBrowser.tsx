"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { Bi } from "@/components/ui/Bi";
import { Glossed } from "@/components/ui/Glossed";

type Item = { slug: string; tags: string[]; node: ReactNode };
type TagInfo = { name: string; en: string; intro: string };

const TAG_EVENT = "works-tag-change";
const readTag = () => new URLSearchParams(location.search).get("tag") ?? "";
function subscribe(cb: () => void) {
  window.addEventListener("popstate", cb);
  window.addEventListener(TAG_EVENT, cb);
  return () => {
    window.removeEventListener("popstate", cb);
    window.removeEventListener(TAG_EVENT, cb);
  };
}

/**
 * 作品列表的標籤篩選（分類切換是另外的頁面，這裡只管標籤）。
 *
 * 選中的標籤寫進網址 ?tag=，可以直接分享；作品頁上的標籤也是連到這裡。
 * ⚠️ 篩選一律用 hidden 切換、不卸載卡片，介紹文字也是全部先渲染再切換：
 *    英文模式是 Google 翻譯在瀏覽器裡改寫文字節點，React 之後若改寫或移除同一個文字節點會直接出錯（白屏）。
 */
export function WorksBrowser({ items, tags, defaultIntro, label }: { items: Item[]; tags: TagInfo[]; defaultIntro: string; label: string }) {
  // 選中的標籤就是網址上的 ?tag=（靜態網站沒有伺服器端的查詢字串，伺服器渲染時一律是「全部」）
  const raw = useSyncExternalStore(subscribe, readTag, () => "");
  const tag = tags.some((x) => x.name === raw) ? raw : "";

  function choose(t: string) {
    const url = new URL(location.href);
    if (t) url.searchParams.set("tag", t);
    else url.searchParams.delete("tag");
    history.replaceState(history.state, "", url);
    window.dispatchEvent(new Event(TAG_EVENT));
  }

  const chip =
    "border px-3.5 py-1.5 text-[0.9375rem] leading-snug transition-colors aria-pressed:border-flame aria-pressed:bg-flame aria-pressed:text-plate border-line text-paper/90 hover:border-ash";

  return (
    <>
      <div role="group" aria-label={`${label}：依標籤篩選`} className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={tag === ""} onClick={() => choose("")} className={chip}>
          <Bi zh="全部" en="All" />
        </button>
        {tags.map((t) => (
          <button key={t.name} type="button" aria-pressed={tag === t.name} onClick={() => choose(t.name)} className={chip}>
            <Bi zh={t.name} en={t.en} />
          </button>
        ))}
      </div>

      <div className="mt-5 min-h-[1.75em] max-w-2xl text-ash">
        <p hidden={tag !== ""}>
          <Glossed text={defaultIntro} />
        </p>
        {tags.map((t) => (
          <p key={t.name} hidden={tag !== t.name}>
            <Glossed text={t.intro} />
          </p>
        ))}
      </div>

      <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => (
          <li key={it.slug} hidden={tag !== "" && !it.tags.includes(tag)}>
            {it.node}
          </li>
        ))}
      </ul>
    </>
  );
}
