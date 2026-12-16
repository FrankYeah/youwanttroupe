"use client";

import { useEffect, useSyncExternalStore } from "react";

/**
 * 一鍵切換英文（2026-12 劇團要求，做法照 2026-10-20 群組裡 Frank 提的基隆市文化觀光局網站：AI 自動翻譯）。
 *
 * 原理：Google 網站翻譯（translate.google.com 的 element.js）讀 cookie googtrans=/zh-TW/en，在瀏覽器裡把頁面文字換成英文。
 * 網站本身只有中文一份，劇團每季更新作品之後英文也自動跟著有，不用另外維護翻譯。
 * 代價：是機器翻譯，人名、劇名會被直譯；要人工校對的頁面以後可以另外做英文版。
 *
 * ⚠️ 翻譯會改寫頁面上的文字節點，React 之後再去改同一個節點會出錯，所以英文模式下：
 *    1. 站內連結一律整頁重新載入（不走 Next 的站內換頁），新頁面載入後 Google 再翻一次；
 *    2. 會變動的介面（作品標籤篩選）只切換 hidden，不改字（見 WorksBrowser）。
 */

const COOKIE = "googtrans";
const EN = "/zh-TW/en";

function readLang(): "zh" | "en" {
  // Google 載入後會把 cookie 改寫成 /zh-CN/en（2026-12-16 實測），只看目標語言
  return document.cookie.split("; ").some((c) => c.startsWith(`${COOKIE}=`) && c.endsWith("/en")) ? "en" : "zh";
}
const noop = () => () => {};

function setLang(lang: "zh" | "en") {
  const host = location.hostname;
  // Google 自己也會在上層網域寫同名 cookie，切回中文時每一種都要清掉
  for (const domain of ["", `; domain=${host}`, `; domain=.${host}`, `; domain=.${host.split(".").slice(-2).join(".")}`]) {
    document.cookie = `${COOKIE}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
  }
  if (lang === "en") document.cookie = `${COOKIE}=${EN}; path=/; max-age=31536000; SameSite=Lax`;
  location.reload();
}

/** 頁首的切換鈕 */
export function LangSwitch({ className = "" }: { className?: string }) {
  const lang = useSyncExternalStore(noop, readLang, () => "zh" as const);
  return (
    <button
      type="button"
      translate="no"
      onClick={() => setLang(lang === "en" ? "zh" : "en")}
      className={`notranslate border border-line px-2.5 py-1 font-num text-sm font-semibold tracking-wide transition-colors hover:border-peach hover:text-peach ${className}`}
      aria-label={lang === "en" ? "切換回中文" : "Switch to English (machine translation)"}
      lang={lang === "en" ? "zh-Hant-TW" : "en"}
    >
      {lang === "en" ? "中文" : "EN"}
    </button>
  );
}

declare global {
  interface Window {
    __ywTranslateInit?: () => void;
    google?: {
      translate?: {
        TranslateElement: new (opts: object, id: string) => unknown;
      };
    };
  }
}

/** 英文模式時載入 Google 翻譯，並把站內連結改成整頁載入。放在 layout 裡，每頁一次 */
export function LangRuntime() {
  useEffect(() => {
    if (readLang() !== "en") return;
    document.documentElement.classList.add("lang-en");

    window.__ywTranslateInit = () => {
      if (!window.google?.translate) return;
      new window.google.translate.TranslateElement({ pageLanguage: "zh-TW", includedLanguages: "en", autoDisplay: false }, "google-translate");
    };
    if (!document.getElementById("google-translate-script")) {
      const s = document.createElement("script");
      s.id = "google-translate-script";
      s.src = "https://translate.google.com/translate_a/element.js?cb=__ywTranslateInit";
      s.async = true;
      document.body.appendChild(s);
    }

    // 站內連結整頁載入（捕獲階段，搶在 Next 的 Link 之前）
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.origin !== location.origin) return;
      if (a.pathname === location.pathname && a.search === location.search && a.hash) return; // 同頁錨點照常
      e.preventDefault();
      e.stopPropagation();
      location.href = a.href;
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return <div id="google-translate" hidden />;
}
