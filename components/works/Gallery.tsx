"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Img } from "@/lib/types";
import { imgSrc, srcSet } from "@/lib/ik";
import { IconChevron, IconClose } from "@/components/site/icons";
import { Glossed } from "@/components/ui/Glossed";

/** 劇照格＋燈箱。燈箱可以用左右鍵、手機左右滑切換，Esc 或關閉鈕離開 */
export function Gallery({ photos, title }: { photos: Img[]; title: string }) {
  const box = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);
  const n = photos.length;

  const open = (i: number) => {
    setIndex(i);
    box.current?.showModal();
  };
  const go = useCallback((d: number) => setIndex((i) => (i + d + n) % n), [n]);

  useEffect(() => {
    const dlg = box.current;
    if (!dlg) return;
    const onKey = (e: KeyboardEvent) => {
      if (!dlg.open) return;
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  // 先把前後兩張載好，切換時不用等
  useEffect(() => {
    if (!box.current?.open) return;
    for (const d of [1, -1]) {
      const p = photos[(index + d + n) % n];
      const im = new Image();
      im.src = imgSrc(p, 1600);
    }
  }, [index, n, photos]);

  const cur = photos[index];

  return (
    <>
      <ul className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3">
        {photos.map((p, i) => (
          <li key={p.src + i}>
            <button type="button" onClick={() => open(i)} className="group block aspect-[3/2] w-full overflow-hidden bg-plate-2" aria-label={`放大第 ${i + 1} 張劇照`}>
              <img
                src={imgSrc(p, 720)}
                srcSet={srcSet(p, 960)}
                sizes="(min-width: 1280px) 400px, (min-width: 768px) 31vw, 46vw"
                width={p.w}
                height={p.h}
                alt={`${title} 劇照 ${i + 1}`}
                loading="lazy"
                decoding="async"
                className="size-full object-cover object-[center_35%] transition-opacity group-hover:opacity-85"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={box}
        aria-label={`${title} 劇照`}
        className="m-0 h-dvh w-screen bg-plate p-0 text-paper"
        onClick={(e) => {
          if (e.target === e.currentTarget) box.current?.close();
        }}
      >
        <div
          className="relative flex h-full flex-col"
          onPointerDown={(e) => (startX.current = e.clientX)}
          onPointerUp={(e) => {
            if (startX.current === null) return;
            const dx = e.clientX - startX.current;
            startX.current = null;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          }}
        >
          <div className="flex items-center justify-between px-4 py-3 sm:px-6">
            <p className="font-num text-lg font-semibold tracking-wide" aria-live="polite">
              {index + 1} / {n}
            </p>
            <button type="button" onClick={() => box.current?.close()} className="flex items-center gap-2 px-2 py-2 text-base font-bold transition-colors hover:text-peach" autoFocus>
              <IconClose className="size-6" />
              關閉
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-16" onClick={(e) => e.target === e.currentTarget && box.current?.close()}>
            {cur && (
              <img
                key={cur.src}
                src={imgSrc(cur, 1600)}
                srcSet={srcSet(cur)}
                sizes="100vw"
                width={cur.w}
                height={cur.h}
                alt={`${title} 劇照 ${index + 1}`}
                className="max-h-full w-auto object-contain select-none"
                draggable={false}
              />
            )}
            {n > 1 && (
              <>
                <button type="button" onClick={() => go(-1)} className="absolute top-1/2 left-1 -translate-y-1/2 bg-plate/70 p-3 hover:text-peach sm:left-3" aria-label="上一張">
                  <IconChevron dir="left" className="size-7" />
                </button>
                <button type="button" onClick={() => go(1)} className="absolute top-1/2 right-1 -translate-y-1/2 bg-plate/70 p-3 hover:text-peach sm:right-3" aria-label="下一張">
                  <IconChevron className="size-7" />
                </button>
              </>
            )}
          </div>
          <p className="px-4 py-3 text-center text-sm text-ash sm:px-6"><Glossed text={title} /></p>
        </div>
      </dialog>
    </>
  );
}
