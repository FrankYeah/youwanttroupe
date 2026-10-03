"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { withBase } from "@/lib/site";

/**
 * 首頁開場下面的劇團歷程短片（58.6 秒）：桌機（lg 以上）播橫式 1920×1080、手機播直式 1080×1920，兩邊只下載自己那一支。
 * 做法照 Frank 自己網站的 IntroVideo（siddharam-site/components/common/IntroVideo.tsx）：
 *
 * ⚠️ 用 JS 判斷寬度、只掛載要播的那一支 <video>：display:none 擋不住影片下載，
 *    兩支都放進頁面再用 CSS 藏，手機就會白下載桌機那支。
 *
 * - 第一次渲染（還沒判定寬度）先出封面圖，跟影片同一個框，換成影片時版面不會跳。
 *   兩張封面都放、用 CSS 切：藏起來的那張是 lazy，不會被下載。
 * - 捲進畫面才開始播（也才開始下載），捲出去就暫停，所以沒捲到這裡的訪客一個位元組都不用載。
 *   自動播放一定要靜音，字卡把整件事講完了，沒聲音也看得懂；控制列可以開聲音。
 * - 開著「減少動態效果」的人不自動播放，留封面與控制列讓他自己按，按了就有聲音。
 * - 片子最後 0.5 秒淡到黑、開頭從黑燈亮，循環播放接回開頭不會跳。
 *
 * 影片原始檔、每一句的出處、重出指令在 ../video/README.md（這個 repo 外面）。
 * 換片：網頁用的小檔是母帶（1920×1080／1080×1920、CRF 16）再壓一次，2026-10-03 那版橫式 8.3 MB、直式 6.9 MB，對母帶 SSIM 0.98：
 *   ffmpeg -i 母帶.mp4 -c:v libx264 -preset veryslow -crf 28 -pix_fmt yuv420p -colorspace bt709 -movflags +faststart -c:a aac -b:a 128k public/video/story-wide.mp4
 * 封面是開場 4.2 秒那一格（《小灰俠》的舞台燈，不跟首頁開場的標語與劇照重複），用渲染器截無損的那一格再轉 WebP（約 50 KB）：
 *   magick 那一格.png -quality 80 public/video/story-wide-poster.webp
 */
const WIDE = { src: "/video/story-wide.mp4", poster: "/video/story-wide-poster.webp" };
const TALL = { src: "/video/story-tall.mp4", poster: "/video/story-tall-poster.webp" };
const LABEL = "慾望劇團歷程短片";

/** 媒體查詢的結果；建置時（伺服器端）與第一次渲染是 null，掛上去之後才是 true／false，視窗改變寬度會跟著變 */
function useMedia(query: string): boolean | null {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => null,
  );
}

export function StoryVideo() {
  const desktop = useMedia("(min-width: 1024px)");
  const reduced = useMedia("(prefers-reduced-motion: reduce)") === true;
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || reduced) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [desktop, reduced]);

  const v = desktop ? WIDE : TALL;

  return (
    <div className="relative mx-auto aspect-[9/16] w-full max-w-[420px] overflow-hidden bg-plate-2 lg:aspect-video lg:max-w-none">
      {desktop === null ? (
        <>
          <img src={withBase(TALL.poster)} alt={LABEL} width={1080} height={1920} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover lg:hidden" />
          <img src={withBase(WIDE.poster)} alt={LABEL} width={1920} height={1080} loading="lazy" decoding="async" className="absolute inset-0 hidden size-full object-cover lg:block" />
        </>
      ) : (
        <video
          key={v.src}
          ref={ref}
          className="absolute inset-0 size-full"
          poster={withBase(v.poster)}
          muted={!reduced}
          loop
          playsInline
          controls
          preload="none"
          aria-label={LABEL}
        >
          <source src={withBase(v.src)} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
