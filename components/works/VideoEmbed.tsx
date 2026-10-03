"use client";

import { useState } from "react";
import { IconPlay } from "@/components/site/icons";

/**
 * 精彩回顧影片。資料裡存的是影片頁網址：
 *   YouTube：先只顯示縮圖，按了才載入播放器（一支播放器約 1 MB，頁面不用一打開就全部下載）
 *   Facebook：用官方的影片外掛，捲到附近才載入
 */
export function VideoEmbed({ url, title }: { url: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  const yt = url.match(/[?&]v=([\w-]{6,})/);

  if (yt) {
    const id = yt[1];
    return (
      <div className="relative aspect-video overflow-hidden bg-plate-2">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 block w-full" aria-label={`播放影片：${title}`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="size-full object-cover opacity-80 transition-opacity group-hover:opacity-100" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid size-16 place-items-center bg-flame text-plate transition-colors group-hover:bg-peach">
                <IconPlay className="ml-1 size-8" />
              </span>
            </span>
          </button>
        )}
      </div>
    );
  }

  const src = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&width=560`;
  return (
    <div>
      <div className="relative aspect-video overflow-hidden bg-plate-2">
        <iframe
          src={src}
          title={title}
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      </div>
      <a href={url} target="_blank" rel="noopener" className="text-link mt-2 inline-block text-sm text-ash">
        在 Facebook 開啟這支影片
      </a>
    </div>
  );
}
