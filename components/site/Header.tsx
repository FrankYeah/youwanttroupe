"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { nav } from "./nav";
import { contact } from "@/content/site";
import { IconClose, IconFacebook, IconInstagram, IconMenu, IconYoutube } from "./icons";
import { withBase } from "@/lib/site";
import { LangSwitch } from "./LangSwitch";
import { Bi } from "@/components/ui/Bi";

function withSlash(p: string) {
  return p.endsWith("/") ? p : `${p}/`;
}

export function Header() {
  const pathname = withSlash(usePathname() || "/");
  const menu = useRef<HTMLDialogElement>(null);
  const isActive = (href: string) => pathname.startsWith(href);

  // 換頁後把手機選單關掉（Next 的站內換頁不會重新載入頁面）
  useEffect(() => {
    menu.current?.close();
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-plate">
      <div className="mx-auto flex h-(--header-h) max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="慾望劇團 You Want Troupe 首頁">
          <img src={withBase("/logo.png")} alt="" width={480} height={334} className="h-9 w-auto lg:h-11" />
          <span translate="no" className="notranslate hidden font-num text-xl font-bold tracking-wide text-paper sm:block">
            You Want Troupe
          </span>
        </Link>

        <nav aria-label="主選單" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="relative block py-2 text-[0.9375rem] font-bold tracking-wider text-paper transition-colors hover:text-peach aria-[current=page]:text-peach"
                >
                  <Bi zh={item.label} en={item.en} />
                  {isActive(item.href) && <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-flame" aria-hidden="true" />}
                </Link>
              </li>
            ))}
            <li>
              <LangSwitch />
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-3 lg:hidden">
          <LangSwitch />
          <button
            type="button"
            onClick={() => menu.current?.showModal()}
            className="-mr-2 flex items-center gap-2 px-2 py-2 text-base font-bold transition-colors hover:text-peach"
            aria-haspopup="dialog"
          >
            <IconMenu className="size-6" />
            選單
          </button>
        </div>
      </div>

      {/* 手機選單：原生 dialog 在最上層渲染，祖先元素的 transform／濾鏡壓不扁它，Esc 也能直接關 */}
      <dialog ref={menu} aria-label="選單" className="m-0 h-dvh w-screen bg-plate p-0 text-paper backdrop:bg-plate lg:hidden">
        <div className="flex h-full flex-col px-4 sm:px-6">
          <div className="flex h-(--header-h) items-center justify-between">
            <img src={withBase("/logo.png")} alt="" width={480} height={334} className="h-9 w-auto" />
            <button type="button" onClick={() => menu.current?.close()} className="-mr-2 flex items-center gap-2 px-2 py-2 text-base font-bold transition-colors hover:text-peach">
              <IconClose className="size-6" />
              關閉
            </button>
          </div>
          <nav aria-label="主選單" className="mt-6 flex-1">
            <ul className="space-y-1">
              <li>
                <Link href="/" className="flex items-baseline gap-3 py-3 font-display text-4xl font-black" onClick={() => menu.current?.close()}>
                  <Bi zh="首頁" en="Home" />
                  <span className="zh-only font-num text-lg font-semibold text-ash">Home</span>
                </Link>
              </li>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => menu.current?.close()}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="flex items-baseline gap-3 py-3 font-display text-4xl font-black aria-[current=page]:text-peach"
                  >
                    <Bi zh={item.label} en={item.en} />
                    <span className="zh-only font-num text-lg font-semibold text-ash">{item.en}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="border-t border-line py-6 text-sm text-ash">
            <div className="flex gap-5 text-paper">
              <a href={contact.facebook} target="_blank" rel="noopener" aria-label="Facebook 粉絲專頁">
                <IconFacebook className="size-6" />
              </a>
              <a href={contact.instagram} target="_blank" rel="noopener" aria-label="Instagram">
                <IconInstagram className="size-6" />
              </a>
              <a href={contact.youtube} target="_blank" rel="noopener" aria-label="YouTube 頻道">
                <IconYoutube className="size-6" />
              </a>
            </div>
            <p className="mt-4">
              <a href={`tel:${contact.phone.replace(/-/g, "")}`}>{contact.phone}</a>
              <span className="mx-2" aria-hidden="true">
                ｜
              </span>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
          </div>
        </div>
      </dialog>
    </header>
  );
}
