// 舊站網址 → 新站網址的轉址頁（寫進 public/，建置時原樣複製到 out/）。
// GitHub Pages 沒有伺服器端轉址，所以每個舊網址放一個立刻跳轉的小頁面（meta refresh＋JS＋canonical）。
// 跳轉目標寫成相對路徑（"team/"）：舊網址都在根目錄，正式站跳到 /team/、掛在子路徑的預覽站跳到 /youwanttroupe/team/，
// 同一份檔案兩邊都對。canonical 照樣寫正式站的完整網址。
// ⚠️ 轉址頁不可以加 noindex：Google 把 0 秒的 meta refresh 當成永久轉址，會把舊網址累積的排名接到新網址；
// 加了 noindex 就整頁丟掉、不接（2026-12-28 Search Console 來信，originalProduct.html、dramaTeach.html 兩頁）。
// canonical 不帶 ?tag=：作品列表的標籤網址自己宣告的標準網址是 /works/，這裡要跟它一致。
// 用法：node scripts/gen-legacy-redirects.mjs   （改了對照表才需要重跑）
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const LEGACY = {
  "groupPerson.html": "/team/",
  "projectAll.html": "/works/",
  "contactMap.html": "/contact/",
  // 2026-12 分類改成四大業務分類（原創作品、多元展演、戲劇培育、劇團品牌）＋標籤，舊站的子分類頁對到最接近的新分類或標籤
  "originalProduct.html": "/works/original/",
  "originalProductLocal.html": "/works/original/",
  "originalProductYouth.html": "/works/original/",
  "originalProductParent.html": "/works/?tag=%E5%85%92%E7%AB%A5%E5%8A%87", // 親子作品 → 兒童劇
  "activityAct.html": "/works/showcase/",
  "dramaTeach.html": "/works/education/",
  "dramaTeachChild.html": "/works/education/",
  "dramaTeachYouth.html": "/works/?tag=%E9%9D%92%E5%B0%91%E5%B9%B4%E5%8A%87%E5%A0%B4", // 青少年 → 青少年劇場
  "dramaTeachCommunity.html": "/works/?tag=%E7%A4%BE%E5%8D%80%E5%8A%87%E5%A0%B4", // 社區推廣 → 社區劇場
  "dramaTeachWorkshop.html": "/works/education/",
  // 舊站的「最新消息」頁：2020 年 12 月慾望之夜的公告，選單早就拿掉了，新站對應的是那場活動的作品頁
  "newMessage.html": "/works/youwant-night-2/",
};

// "/team/" → "team/"
export const relative = (to) => to.replace(/^\//, "");

// "/works/?tag=…" → "/works/"
export const canonicalPath = (to) => to.split(/[?#]/)[0];

const page = (to) => `<!doctype html>
<html lang="zh-Hant-TW">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>頁面已搬家｜慾望劇團 You Want Troupe</title>
<link rel="canonical" href="https://youwanttroupe.com${canonicalPath(to)}">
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
