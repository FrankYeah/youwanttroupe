import { Fragment } from "react";
import { glossary } from "@/content/glossary";

const entries = glossary.flatMap((g) => g.zh.map((zh) => ({ zh, en: g.en }))).sort((a, b) => b.zh.length - a.zh.length);
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// 書名號一起吃進來：Google 翻譯會把落單的「《」吃掉、跟前一個字黏在一起（2026-12-19 線上實測「SeriesLetter of Keelung Rain》」）
const RE = new RegExp(`(《?(?:${entries.map((e) => escape(e.zh)).join("|")})》?)`, "g");
const EN = new Map(entries.map((e) => [e.zh, e.en]));
// 後面接這些標點時，英文後面不補空格
const NO_SPACE_AFTER = /^[，。、：；！？）」』〉…,.;:!?)]/;

export type GlossPart = { text: string; en?: string; title?: boolean; spaceBefore?: boolean; spaceAfter?: boolean };

/** 把字串切成片段：有固定英文的名稱（content/glossary.ts）帶 en，其餘 en 是 undefined */
export function splitGlossary(text: string): GlossPart[] {
  const raw = text.split(RE).filter((s) => s !== "");
  return raw.map((s, i) => {
    const title = s.startsWith("《") || s.endsWith("》");
    // 名稱本身含書名號的（《鷄籠・基隆》世紀饗宴）先比原字，其餘去掉頭尾的書名號再比
    const en = EN.get(s) ?? EN.get(s.replace(/^《/, "").replace(/》$/, ""));
    if (!en) return { text: s };
    const next = raw[i + 1] ?? "";
    return { text: s, en, title, spaceBefore: i > 0, spaceAfter: next !== "" && !NO_SPACE_AFTER.test(next) };
  });
}

/**
 * 一段中文字：裡面有固定英文的名稱（團名、劇名），英文模式下換成劇團給的英文（不給 Google 翻，劇名用斜體代替書名號），
 * 其餘照常給 Google 翻。中文模式看起來跟原文一模一樣。英文模式的切換見 components/ui/Bi.tsx 與 LangSwitch。
 */
export function Glossed({ text }: { text: string }) {
  const parts = splitGlossary(text);
  if (parts.length === 1 && !parts[0].en) return <>{text}</>;
  return (
    <>
      {parts.map((p, i) =>
        p.en ? (
          <Fragment key={i}>
            <span className="zh-only">{p.text}</span>
            <span className="en-only notranslate" translate="no">
              {p.spaceBefore && " "}
              {p.title ? <i>{p.en}</i> : p.en}
              {p.spaceAfter && " "}
            </span>
          </Fragment>
        ) : (
          <Fragment key={i}>{p.text}</Fragment>
        ),
      )}
    </>
  );
}
