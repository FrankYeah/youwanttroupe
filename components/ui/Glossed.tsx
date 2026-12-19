import { Fragment } from "react";
import { glossary } from "@/content/glossary";
import { Bi } from "./Bi";

const entries = glossary.flatMap((g) => g.zh.map((zh) => ({ zh, en: g.en }))).sort((a, b) => b.zh.length - a.zh.length);
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const RE = new RegExp(`(${entries.map((e) => escape(e.zh)).join("|")})`, "g");
const EN = new Map(entries.map((e) => [e.zh, e.en]));

/** 把字串切成片段：有固定英文的名稱（content/glossary.ts）回傳 en，其餘 en 是 undefined。給測試與 Glossed 共用 */
export function splitGlossary(text: string): { text: string; en?: string }[] {
  return text
    .split(RE)
    .filter((s) => s !== "")
    .map((s) => ({ text: s, en: EN.get(s) }));
}

/**
 * 一段中文字：裡面有固定英文的名稱（團名、劇名），英文模式下換成劇團給的英文（Bi，不給 Google 翻），其餘照常給 Google 翻。
 * 中文模式看起來跟原文一模一樣。
 */
export function Glossed({ text }: { text: string }) {
  const parts = splitGlossary(text);
  if (parts.length === 1 && !parts[0].en) return <>{text}</>;
  return (
    <>
      {parts.map((p, i) => (p.en ? <Bi key={i} zh={p.text} en={p.en} /> : <Fragment key={i}>{p.text}</Fragment>))}
    </>
  );
}
