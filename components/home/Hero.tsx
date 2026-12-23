import Link from "next/link";
import { Picture } from "@/components/ui/Picture";
import { Glossed } from "@/components/ui/Glossed";
import { heroPhoto, heroPhotoAlt } from "@/content/home";

/**
 * 首頁開場：劇照當主角（2026-12 劇團要求「讓演出劇照成為視覺主角、橘色只當重點」）。
 * 桌機：劇照佔右邊七欄、滿高，標語在左邊黑底（字不壓在演員臉上）；手機：劇照在上、文字在下。
 * logo 的紅→橘→蜜桃漸層只留一條細光帶在開場底緣，像舞台邊的腳燈。
 * 載入時跑一次「燈亮」：劇照由暗轉亮、標語逐行升起（系統設定減少動態時直接顯示）。
 */
export function Hero() {
  const lines = ["用戲劇拉近", "人與人之間的距離"];
  // 標語字級的上限：1280 以上文字欄會隨螢幕變寬而變窄，固定 3.25rem 在 1920 會差 6px 把「距離」拆成兩行，
  // 所以上限跟著 vw 往下收，讓第二行八個字一路到 3440 都放得下。
  return (
    <section className="relative isolate" aria-label="慾望劇團">
      <div className="lg:grid lg:h-[min(84svh,860px)] lg:grid-cols-12">
        <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:order-2 lg:col-span-7 lg:aspect-auto lg:h-full">
          <Picture img={heroPhoto} alt={heroPhotoAlt} priority sizes="(min-width: 1024px) 60vw, 100vw" className="hero-light absolute inset-0 size-full object-cover object-[42%_35%]" />
          {/* 桌機：照片左緣淡進黑底，跟文字欄接起來 */}
          <div className="absolute inset-y-0 left-0 hidden w-32 bg-[linear-gradient(90deg,var(--color-plate),transparent)] lg:block" aria-hidden="true" />
        </div>

        <div className="wrap pt-10 pb-12 xl:max-w-none lg:order-1 lg:col-span-5 lg:flex lg:flex-col lg:justify-end lg:pr-4 lg:pb-20 xl:pl-[max(3rem,calc((100vw-80rem)/2+3rem))]">
          <p className="font-num text-base font-semibold tracking-wide text-peach">You Want Troupe · Since 2004</p>
          <h1 className="mt-4 font-display text-[clamp(2rem,3.4vw,min(3.25rem,calc(4.4rem-1.05vw)))] leading-[1.25] font-black">
            {lines.map((l, i) => (
              <span key={l} className="hero-line">
                <span style={{ animationDelay: `${0.35 + i * 0.15}s` }}>{l}</span>
              </span>
            ))}
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-paper/85 sm:text-lg">
            <Glossed text="慾望劇團，2004 年成立於基隆的現代戲劇劇團。" />
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/works/" className="bg-flame px-6 py-3 font-bold text-plate transition-colors hover:bg-peach">
              看作品
            </Link>
            <Link href="/contact/" className="border border-paper/60 px-6 py-3 font-bold text-paper transition-colors hover:border-peach hover:text-peach">
              合作邀約
            </Link>
          </div>
        </div>
      </div>

      {/* 腳燈：logo 的漸層只留這一條 */}
      <div className="h-1 bg-[image:linear-gradient(90deg,#ba3420,#e06941_50%,#f6b272)] lg:h-1.5" aria-hidden="true" />
    </section>
  );
}
