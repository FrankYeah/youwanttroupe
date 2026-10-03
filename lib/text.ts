// 把作品資料裡的純文字切成段落與名單。內容的字一個都不改，只決定怎麼排。

export type Block = { kind: "para"; lines: string[] } | { kind: "credits"; rows: { role: string; names: string }[] };

// 「編導｜葉禹廷」「製作人：黃品文」這種一行一個職稱的格式。職稱限 14 字以內、不含句讀，避免把一般句子誤判成名單
const CREDIT_RE = /^([^，。、：:｜|\s][^，。：:｜|]{0,13}?)\s*[｜:：]\s*(.+)$/;

export function parseBlocks(text: string): Block[] {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.split("\n").map((l) => l.trim()).filter(Boolean))
    .filter((lines) => lines.length > 0)
    .map((lines): Block => {
      const matches = lines.map((l) => l.match(CREDIT_RE));
      const hits = matches.filter(Boolean).length;
      // 一段裡至少兩行、而且全部都是「職稱｜名字」才排成名單
      if (lines.length >= 2 && hits === lines.length) {
        return { kind: "credits", rows: matches.map((m) => ({ role: m![1].trim(), names: m![2].trim() })) };
      }
      return { kind: "para", lines };
    });
}

/** 「48 場」「141 週年」：桌機的 keep-all 會把數字跟後面的中文拆到兩行，渲染時把中間那格換成不斷行空格 */
export function keepUnit(text: string): string {
  return text.replace(/(\d)[ ](?=[\u4e00-\u9fff])/g, "$1\u00a0");
}

/** 行內連結：資料裡寫成 [文字](網址) */
export type Inline = { text: string; href?: string };

export function parseInline(line: string): Inline[] {
  const out: Inline[] = [];
  const re = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(line))) {
    if (m.index > last) out.push({ text: line.slice(last, m.index) });
    out.push({ text: m[1], href: m[2] });
    last = m.index + m[0].length;
  }
  if (last < line.length) out.push({ text: line.slice(last) });
  return out;
}

/** 演出歷程：空一行是另一個場次；以日期或月份開頭的行是時間，其餘是地點或說明 */
export function parseSchedule(text: string): { label: boolean; text: string }[][] {
  return text
    .split(/\n\s*\n/)
    .map((p) =>
      p
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
        .map((l) => ({ label: !/^(\d{1,2}\s*[\/月]|\d{1,2}-\d{1,2}月|[（(]?[一二三四五六日]\s*[)）])/.test(l), text: l })),
    )
    .filter((g) => g.length);
}
