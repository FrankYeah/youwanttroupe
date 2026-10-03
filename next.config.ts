import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 純靜態輸出到 out/，放 GitHub Pages（正式站）與 Cloudflare Pages（預覽站）。
  // 網站沒有任何要伺服器的功能：圖片走 ImageKit 的網址縮圖，表單一律連到外部。
  output: "export",
  // 每頁輸出成 資料夾/index.html，網址是 /works/ 這種結尾斜線的形式。
  // GitHub Pages 遇到「同名的 .html 與資料夾並存」時行為不一，這樣寫最穩。
  trailingSlash: true,
  // 網站掛在哪個路徑底下。正式站在網域根目錄（空字串）；給客戶看的 GitHub 預覽站是專案網址
  // frankyeah.github.io/youwanttroupe/，整站要加 /youwanttroupe 前綴。
  // 部署流程（.github/workflows/deploy.yml）用 actions/configure-pages 算出來傳進來，不用手動設。
  // <Link> 會自己加前綴；<img src="/…">、影片這種直接寫路徑的要經過 lib/site.ts 的 withBase()。
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  images: { unoptimized: true },
};

export default nextConfig;
