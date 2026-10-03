// 舊站網址 → 新站網址的轉址頁（寫進 public/，建置時原樣複製到 out/）。
// GitHub Pages 沒有伺服器端轉址，所以每個舊網址放一個立刻跳轉的小頁面（meta refresh＋JS＋canonical）。
// 跳轉目標寫成相對路徑（"team/"）：舊網址都在根目錄，正式站跳到 /team/、掛在子路徑的預覽站跳到 /youwanttroupe/team/，
// 同一份檔案兩邊都對。canonical 照樣寫正式站的完整網址。
// 用法：node scripts/gen-legacy-redirects.mjs   （改了對照表才需要重跑）
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const LEGACY = {
  "groupPerson.html": "/team/",
  "projectAll.html": "/works/",
  "contactMap.html": "/contact/",
  "originalProduct.html": "/works/original/",
  "originalProductLocal.html": "/works/original/#local",
  "originalProductYouth.html": "/works/original/#youth",
  "originalProductParent.html": "/works/original/#family",
  "activityAct.html": "/works/activity/",
  "dramaTeach.html": "/works/education/",
  "dramaTeachChild.html": "/works/education/#child",
  "dramaTeachYouth.html": "/works/education/#youth",
  "dramaTeachCommunity.html": "/works/education/#community",
  "dramaTeachWorkshop.html": "/works/education/#workshop",
  // 舊站的「最新消息」頁：2020 年 12 月慾望之夜的公告，選單早就拿掉了，新站對應的是那場活動的作品頁
  "newMessage.html": "/works/activity/youwant-night-2/",
};

// "/team/" → "team/"
export const relative = (to) => to.replace(/^\//, "");

const page = (to) => `<!doctype html>
<html lang="zh-Hant-TW">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>頁面已搬家｜慾望劇團 You Want Troupe</title>
<meta name="robots" content="noindex, follow">
<link rel="canonical" href="https://youwanttroupe.com${to.split("#")[0]}">
<meta http-equiv="refresh" content="0; url=${relative(to)}">
<script>location.replace(${JSON.stringify(relative(to))})</script>
<style>body{margin:0;padding:2rem;background:#120c0a;color:#f7f3dc;font:1.1rem/1.8 "PingFang TC",sans-serif}a{color:#f6b272}</style>
</head>
<body>
<p>這一頁已經搬到<a href="${relative(to)}">新的位置</a>。</p>
</body>
</html>
`;

if (process.argv[1] && fileURLToPath(import.meta.url) === (await import("node:fs")).realpathSync(process.argv[1])) {
  const dir = new URL("../public/", import.meta.url);
  for (const [from, to] of Object.entries(LEGACY)) writeFileSync(new URL(from, dir), page(to));
  console.log(`寫入 ${Object.keys(LEGACY).length} 個轉址頁到 public/`);
}
