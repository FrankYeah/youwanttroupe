import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 純靜態輸出到 out/，放 GitHub Pages（正式站）與 Cloudflare Pages（預覽站）。
  // 網站沒有任何要伺服器的功能：圖片走 ImageKit 的網址縮圖，表單一律連到外部。
  output: "export",
  // 每頁輸出成 資料夾/index.html，網址是 /works/ 這種結尾斜線的形式。
  // GitHub Pages 遇到「同名的 .html 與資料夾並存」時行為不一，這樣寫最穩。
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
