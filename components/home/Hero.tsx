import Link from "next/link";
import { Picture } from "@/components/ui/Picture";
import { heroPhoto, heroPhotoAlt } from "@/content/home";

/**
 * 首頁開場：把 logo 的構造放大成舞台。
 * 漸層光區（logo 的紅→橘→蜜桃）＋內圈黑框（logo 的黑邊）＋黑色超粗標語（logo 的剪紙字），
 * 劇照用斜線切進來，像剪紙的切口。全站只有這裡用到大面積漸層。
 * 載入時跑一次「燈亮」：光區由暗轉亮、標語逐行升起（系統設定減少動態時直接顯示）。
 */
export function Hero() {
  const lines = ["用戲劇", "拉近人與人", "之間的距離"];
  return (
    <section className="relative isolate overflow-hidden" aria-label="慾望劇團">
      <div className="hero-light absolute inset-0 -z-10 bg-[image:var(--stage-light)]" aria-hidden="true" />
      <div className="m-3 border-10 border-plate sm:m-4 sm:border-[14px] lg:m-5 lg:border-[18px]">
        <div className="grid lg:min-h-[min(76svh,780px)] lg:grid-cols-12">
          <div className="flex flex-col justify-center px-5 pt-10 pb-10 text-plate sm:px-9 lg:col-span-7 lg:py-16 lg:pr-4 lg:pl-14">
            <h1 className="font-display text-[clamp(2.75rem,6.6vw,6.5rem)] leading-[1.06] font-black tracking-[-0.01em]">
              {lines.map((l, i) => (
                <span key={l} className="hero-line">
                  <span style={{ animationDelay: `${0.35 + i * 0.15}s` }}>{l}</span>
                </span>
              ))}
            </h1>
            <p className="mt-7 text-lg leading-relaxed font-bold text-balance sm:text-xl">
              <span className="block">慾望劇團 You Want Troupe</span>
              <span className="block">2004 年成立於基隆的現代戲劇劇團</span>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/works/" className="bg-plate px-7 py-3.5 text-lg font-bold text-paper transition-colors hover:text-peach">
                看作品
              </Link>
              <Link href="/contact/" className="border-2 border-plate px-7 py-3 text-lg font-bold text-plate transition-colors hover:bg-plate hover:text-paper">
                聯絡慾望
              </Link>
            </div>
          </div>
          <div className="relative min-h-[17rem] [clip-path:polygon(0_14%,100%_0,100%_100%,0_100%)] sm:min-h-[24rem] lg:col-span-5 lg:min-h-0 lg:[clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)]">
            <Picture img={heroPhoto} alt={heroPhotoAlt} priority sizes="(min-width: 1024px) 42vw, 100vw" className="absolute inset-0 size-full object-cover object-[38%_center]" />
          </div>
        </div>
      </div>
    </section>
  );
}
