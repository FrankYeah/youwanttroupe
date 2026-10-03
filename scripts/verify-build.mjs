// 建置後檢查 out/（npm run build 之後跑 npm run verify）。任何一項失敗離開碼就是 1。
//   1. 必要檔案都在（首頁、各頁、404、sitemap、CNAME…）
//   2. 作品頁數量釘死，少一頁就紅
//   3. 每個舊網址轉址頁都在，而且指到的新頁面存在
//   4. 全站每一條站內連結（含 #錨點）都指得到東西
//   5. 404 頁沒有框架預設的英文句；每頁都有 lang 與 <title>；沒有殘留 localhost
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const OUT = new URL("../out/", import.meta.url).pathname;
const EXPECT_WORKS = 83; // 作品數，新增作品時一起改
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
for (const f of ["index.html", "404.html", "about/index.html", "team/index.html", "works/index.html", "contact/index.html", "works/original/index.html", "works/activity/index.html", "works/education/index.html", "sitemap.xml", "robots.txt", "CNAME", ".nojekyll", "favicon.ico", "icon.png", "apple-touch-icon.png", "og.jpg", "logo.png"]) {
  if (!existsSync(join(OUT, f))) fail(`少了 ${f}`);
}
if (existsSync(join(OUT, "CNAME")) && readFileSync(join(OUT, "CNAME"), "utf8").trim() !== "youwanttroupe.com") fail("CNAME 內容不是 youwanttroupe.com");

// 2. 作品頁數量
const workPages = ["original", "activity", "education"].flatMap((c) =>
  readdirSync(join(OUT, "works", c)).filter((d) => existsSync(join(OUT, "works", c, d, "index.html"))),
);
if (workPages.length !== EXPECT_WORKS) fail(`作品頁有 ${workPages.length} 頁，預期 ${EXPECT_WORKS} 頁`);
const sitemap = readFileSync(join(OUT, "sitemap.xml"), "utf8");
const sitemapUrls = [...sitemap.matchAll(/<loc>https:\/\/youwanttroupe\.com([^<]*)<\/loc>/g)].map((m) => m[1]);
for (const u of sitemapUrls) if (!existsSync(fileFor(u))) fail(`sitemap 列了不存在的頁面：${u}`);

// 3. 舊網址轉址頁
const { LEGACY } = await import("./gen-legacy-redirects.mjs");
for (const [from, to] of Object.entries(LEGACY)) {
  const f = join(OUT, from);
  if (!existsSync(f)) {
    fail(`少了舊網址轉址頁 /${from}`);
    continue;
  }
  const html = readFileSync(f, "utf8");
  if (!html.includes(`url=${to}`)) fail(`/${from} 沒有轉到 ${to}`);
  if (!existsSync(fileFor(to))) fail(`/${from} 轉到的 ${to} 不存在`);
}

// 4. 站內連結與錨點
const htmlFiles = walk(OUT).filter((f) => f.endsWith(".html"));
const idsCache = new Map();
const idsOf = (file) => {
  if (!idsCache.has(file)) idsCache.set(file, new Set([...readFileSync(file, "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  return idsCache.get(file);
};
let linkCount = 0;
for (const file of htmlFiles) {
  const html = readFileSync(file, "utf8");
  const rel = "/" + relative(OUT, file);
  for (const m of html.matchAll(/href="(\/[^"]*)"/g)) {
    const href = m[1].replace(/&amp;/g, "&");
    if (href.startsWith("//") || href.startsWith("/_next/")) continue;
    linkCount++;
    const target = fileFor(href);
    if (!existsSync(target)) {
      fail(`${rel} 連到不存在的 ${href}`);
      continue;
    }
    const hash = href.split("#")[1];
    if (hash && target.endsWith(".html") && !idsOf(target).has(decodeURIComponent(hash))) fail(`${rel} 連到 ${href}，但那頁沒有 #${hash}`);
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
const notFound = readFileSync(join(OUT, "404.html"), "utf8");
if (/This page could not be found/.test(notFound)) fail("404.html 殘留框架預設的英文句");
if (!notFound.includes("找不到這一頁")) fail("404.html 不是自訂的 404 頁");

// 分享預覽圖要是絕對網址（Facebook 不吃相對路徑）
for (const file of htmlFiles) {
  for (const m of readFileSync(file, "utf8").matchAll(/<meta property="og:image" content="([^"]+)"/g)) {
    if (!m[1].startsWith("https://")) fail(`/${relative(OUT, file)} 的 og:image 不是絕對網址：${m[1]}`);
  }
}

// 預覽站與正式站的 robots 不能搞混
const robots = readFileSync(join(OUT, "robots.txt"), "utf8");
const preview = process.env.SITE_PREVIEW === "1";
if (preview && !/Disallow: \/\s*$/m.test(robots)) fail("預覽站的 robots.txt 沒有全擋");
if (!preview && /Disallow: \/\s*$/m.test(robots)) fail("正式站的 robots.txt 把整站擋掉了（是不是用預覽模式建置的？）");

console.log(`檢查了 ${htmlFiles.length} 個 HTML、${linkCount} 條站內連結、${Object.keys(LEGACY).length} 個舊網址轉址、${workPages.length} 個作品頁（${preview ? "預覽站" : "正式站"}建置）`);
if (fails.length) {
  console.error(`❌ ${fails.length} 個問題：`);
  for (const f of fails) console.error("  - " + f);
  process.exitCode = 1;
} else {
  console.log("✅ 全部通過");
}
finished = true;
