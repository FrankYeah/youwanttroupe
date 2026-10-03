import Link from "next/link";

export const metadata = { title: "找不到這一頁" };

const ways = [
  { href: "/", label: "回首頁" },
  { href: "/works/", label: "慾望作品" },
  { href: "/team/", label: "慾望成員" },
  { href: "/contact/", label: "聯絡慾望" },
];

/** 舊網址大多已經自動轉到新頁面；這裡接住其餘找不到的網址 */
export default function NotFound() {
  return (
    <section className="wrap py-20 lg:py-32">
      <p className="font-stencil text-[clamp(5rem,16vw,11rem)] leading-none text-flame">404</p>
      <h1 className="mt-6 font-display text-[clamp(2rem,5vw,3.25rem)] font-black">找不到這一頁</h1>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-ash">網站在 2026 年改版，有些頁面換了位置。可以從下面幾個地方繼續逛：</p>
      <ul className="mt-10 flex flex-wrap gap-3">
        {ways.map((w) => (
          <li key={w.href}>
            <Link href={w.href} className="block border-2 border-line px-6 py-3 font-bold transition-colors hover:border-flame hover:text-peach">
              {w.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
