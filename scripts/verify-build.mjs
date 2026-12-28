// 建置後檢查 out/（npm run build 之後跑 npm run verify）。任何一項失敗離開碼就是 1。
//   1. 必要檔案都在（首頁、各頁、404、sitemap、CNAME…）
//   2. 作品頁數量釘死，少一頁就紅
//   3. 每個舊網址轉址頁都在，而且指到的新頁面存在
//   4. 全站每一條站內連結（含 #錨點）都指得到東西
//   5. 404 頁沒有框架預設的英文句；每頁都有 lang 與 <title>；沒有殘留 localhost
//   6. 掛在子路徑的預覽站（NEXT_PUBLIC_BASE_PATH=/youwanttroupe）：每一個 href／src／poster 與 CSS 的 url() 都有前綴，
//      漏了前綴的圖片或字型在預覽站上會安靜地壞掉（本機 npm run dev 是根目錄，看不出來）
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = fileURLToPath(new URL("../out/", import.meta.url)); // 不用 .pathname：路徑有中文時那是百分比編碼，每個檔案都會判成不存在
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? ""; // 正式站是空字串
const EXPECT_WORKS = 94; // 作品數，新增作品時一起改（2026-12-16：83 件刪 2 件大溪大禧、加 13 件 2026 作品）
let finished = false;
process.on("exit", () => {
  if (!finished) {
    console.error("❌ 檢查沒有跑完就結束了，不算通過");
    process.exitCode = 1;
  }
});

const fails = [];
const fail = (m) => fails.push(m);

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

// 網址 → out/ 裡的檔案
function fileFor(urlPath) {
  const clean = decodeURIComponent(urlPath.split("#")[0].split("?")[0]);
  if (clean.endsWith("/")) return join(OUT, clean, "index.html");
  return join(OUT, clean);
}

// 1. 必要檔案
for (const f of ["index.html", "404.html", "about/index.html", "team/index.html", "works/index.html", "contact/index.html", "works/original/index.html", "works/showcase/index.html", "works/education/index.html", "works/brand/index.html", "sitemap.xml", "robots.txt", "CNAME", ".nojekyll", "favicon.ico", "icon.png", "apple-touch-icon.png", "og.jpg", "logo.png", "video/story-wide.mp4", "video/story-tall.mp4", "video/story-wide-poster.webp", "video/story-tall-poster.webp"]) {
  if (!existsSync(join(OUT, f))) fail(`少了 ${f}`);
}
if (existsSync(join(OUT, "CNAME")) && readFileSync(join(OUT, "CNAME"), "utf8").trim() !== "youwanttroupe.com") fail("CNAME 內容不是 youwanttroupe.com");

// 2. 作品頁數量
const CATEGORY_DIRS = new Set(["original", "showcase", "education", "brand"]);
const workPages = readdirSync(join(OUT, "works")).filter((d) => !CATEGORY_DIRS.has(d) && existsSync(join(OUT, "works", d, "index.html")));
if (workPages.length !== EXPECT_WORKS) fail(`作品頁有 ${workPages.length} 頁，預期 ${EXPECT_WORKS} 頁`);
const sitemap = readFileSync(join(OUT, "sitemap.xml"), "utf8");
const sitemapUrls = [...sitemap.matchAll(/<loc>https:\/\/youwanttroupe\.com([^<]*)<\/loc>/g)].map((m) => m[1]);
for (const u of sitemapUrls) if (!existsSync(fileFor(u))) fail(`sitemap 列了不存在的頁面：${u}`);

// 3. 舊網址轉址頁
const { LEGACY, relative: rel, canonicalPath } = await import("./gen-legacy-redirects.mjs");
for (const [from, to] of Object.entries(LEGACY)) {
  const f = join(OUT, from);
  if (!existsSync(f)) {
    fail(`少了舊網址轉址頁 /${from}`);
    continue;
  }
  const html = readFileSync(f, "utf8");
  if (!html.includes(`url=${rel(to)}`)) fail(`/${from} 沒有轉到 ${to}（要寫成相對路徑 ${rel(to)}）`);
  if (!existsSync(fileFor(to))) fail(`/${from} 轉到的 ${to} 不存在`);
  // 加了 noindex，Google 會丟掉這一頁、不把舊網址的排名接到新網址（見 gen-legacy-redirects.mjs 檔頭）
  if (/noindex/i.test(html)) fail(`/${from} 有 noindex，轉址頁不可以加`);
  if (!html.includes(`<link rel="canonical" href="https://youwanttroupe.com${canonicalPath(to)}">`)) fail(`/${from} 的 canonical 不是 https://youwanttroupe.com${canonicalPath(to)}`);
}

// 首頁要宣告標準網址：/index.html 也打得開，沒宣告的話 Google 會當成兩個重複的首頁
if (!/<link rel="canonical" href="https:\/\/[^"]+"/.test(readFileSync(join(OUT, "index.html"), "utf8"))) fail("首頁沒有 canonical");

// 4. 站內連結與錨點
const htmlFiles = walk(OUT).filter((f) => f.endsWith(".html"));
const idsCache = new Map();
const idsOf = (file) => {
  if (!idsCache.has(file)) idsCache.set(file, new Set([...readFileSync(file, "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  return idsCache.get(file);
};
// 以 / 開頭的網址：子路徑的建置一定要帶前綴，拿掉前綴之後就是 out/ 裡的位置
function stripBase(url, where) {
  if (!BASE) return url;
  if (url === BASE || url.startsWith(BASE + "/")) return url.slice(BASE.length) || "/";
  fail(`${where} 的 ${url} 沒有加 ${BASE} 前綴（直接寫路徑的要經過 withBase()）`);
  return null;
}
let linkCount = 0;
let assetCount = 0;
for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const rel = "/" + relative(OUT, file);
  for (const m of html.matchAll(/\s(href|src|poster)="(\/[^"]*)"/g)) {
    const [, attr, raw] = m;
    if (raw.startsWith("//")) continue;
    const url = stripBase(raw.replace(/&amp;/g, "&"), rel);
    if (url === null) continue;
    if (attr !== "href" || url.startsWith("/_next/")) {
      // 圖片、影片、封面、框架的 js／css／字型：檔案要在
      assetCount++;
      if (!existsSync(fileFor(url))) fail(`${rel} 的 ${attr} 指到不存在的 ${raw}`);
      continue;
    }
    linkCount++;
    const target = fileFor(url);
    if (!existsSync(target)) {
      fail(`${rel} 連到不存在的 ${raw}`);
      continue;
    }
    const hash = url.split("#")[1];
    if (hash && target.endsWith(".html") && !idsOf(target).has(decodeURIComponent(hash))) fail(`${rel} 連到 ${raw}，但那頁沒有 #${hash}`);
  }
  // 同頁錨點
  for (const m of html.matchAll(/href="#([^"]+)"/g)) {
    if (!idsOf(file).has(decodeURIComponent(m[1]))) fail(`${rel} 的 #${m[1]} 在同一頁找不到`);
  }
  // 5. 基本面
  const isRedirect = Object.keys(LEGACY).some((k) => file.endsWith("/" + k));
  if (!isRedirect) {
    if (!html.includes('lang="zh-Hant-TW"')) fail(`${rel} 沒有 lang="zh-Hant-TW"`);
    if (!/<title>[^<]+<\/title>/.test(html)) fail(`${rel} 沒有 <title>`);
  }
  if (/localhost|127\.0\.0\.1/.test(html)) fail(`${rel} 殘留本機網址`);
}
// 6. CSS 裡的 url()（字型）：/ 開頭的要帶前綴，相對路徑（框架預設的 ../media/…）照 CSS 檔的位置找，檔案都要在。
//    字型檔不見時瀏覽器會安靜地換成系統字，畫面看起來只是「字有點不一樣」
for (const file of walk(OUT).filter((f) => f.endsWith(".css"))) {
  const where = "/" + relative(OUT, file);
  for (const m of readFileSync(file, "utf8").matchAll(/url\(\s*["']?([^)"']+)["']?\s*\)/g)) {
    const raw = m[1];
    if (/^(data:|https?:|#)/.test(raw)) continue;
    assetCount++;
    if (raw.startsWith("/")) {
      const url = stripBase(raw, where);
      if (url !== null && !existsSync(fileFor(url))) fail(`${where} 的 url(${raw}) 指到不存在的檔案`);
    } else if (!existsSync(join(dirname(file), raw.split(/[?#]/)[0]))) fail(`${where} 的 url(${raw}) 指到不存在的檔案`);
  }
}

const notFound = readFileSync(join(OUT, "404.html"), "utf8");
if (/This page could not be found/.test(notFound)) fail("404.html 殘留框架預設的英文句");
if (!notFound.includes("找不到這一頁")) fail("404.html 不是自訂的 404 頁");

// 分享預覽圖要是絕對網址（Facebook 不吃相對路徑）。GitHub 預覽站的站內圖要指向預覽站自己：
// 指回 youwanttroupe.com 的話，上線前那邊還沒有這張圖，客戶用 LINE 開預覽連結會看不到圖（作品頁用 ImageKit 的劇照，不受影響）
const deployUrl = process.env.SITE_PREVIEW === "1" && process.env.SITE_DEPLOY_URL;
for (const file of htmlFiles) {
  for (const m of readFileSync(file, "utf8").matchAll(/<meta property="og:image" content="([^"]+)"/g)) {
    if (!m[1].startsWith("https://")) fail(`/${relative(OUT, file)} 的 og:image 不是絕對網址：${m[1]}`);
    else if (deployUrl && m[1].startsWith("https://youwanttroupe.com/")) fail(`/${relative(OUT, file)} 的 og:image 指回正式站，預覽站要指向 ${deployUrl}：${m[1]}`);
  }
}

// 預覽站與正式站的 robots 不能搞混
const robots = readFileSync(join(OUT, "robots.txt"), "utf8");
const preview = process.env.SITE_PREVIEW === "1";
if (preview && !/Disallow: \/\s*$/m.test(robots)) fail("預覽站的 robots.txt 沒有全擋");
if (!preview && /Disallow: \/\s*$/m.test(robots)) fail("正式站的 robots.txt 把整站擋掉了（是不是用預覽模式建置的？）");

console.log(
  `檢查了 ${htmlFiles.length} 個 HTML、${linkCount} 條站內連結、${assetCount} 個檔案引用、${Object.keys(LEGACY).length} 個舊網址轉址、${workPages.length} 個作品頁（${preview ? "預覽站" : "正式站"}建置${BASE ? `，掛在 ${BASE} 底下` : ""}）`,
);
if (fails.length) {
  console.error(`❌ ${fails.length} 個問題：`);
  for (const f of fails) console.error("  - " + f);
  process.exitCode = 1;
} else {
  console.log("✅ 全部通過");
}
finished = true;
