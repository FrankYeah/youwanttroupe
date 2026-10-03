#!/bin/zsh
# 預覽站：build（不給收錄）→ 部署到 Frank 自己 Cloudflare 帳號的 Pages 專案 youwant-troupe-preview
# 網址 https://youwant-troupe-preview.pages.dev （給 Frank 用手機看進度；正式站在客戶自己的 GitHub Pages）
# ⚠️ wrangler 登入的帳號同時看得到其他客戶的 Cloudflare 帳號，一定要指定帳號，不然可能部署到別人那邊
# ⚠️ 這裡對影片的分段請求（Range）一律回 200，iPhone 播不了首頁短片。給客戶看、在手機上看影片，用 GitHub 預覽站
#    https://frankyeah.github.io/youwanttroupe/ （git push frank rebuild:main）
set -e
cd "$(dirname "$0")/.."
SITE_PREVIEW=1 npx next build
SITE_PREVIEW=1 node scripts/verify-build.mjs
# 預覽站跟正式站內容一樣，被搜尋引擎收錄會變成重複內容；robots.txt 與 meta 之外再加一道回應標頭
printf '/*\n  X-Robots-Tag: noindex, nofollow\n' > out/_headers
# ⚠️ 結尾的 `|| true` 不能拿掉：set -e 底下 grep 沒命中，整支腳本會在這一行安靜結束，下面那句說明永遠印不出來
ACC=$(npx wrangler whoami 2>&1 | grep "Aaa24295234@gmail.com's Account" | grep -oE '[0-9a-f]{32}' || true)
[ ${#ACC} -eq 32 ] || { echo "找不到 Frank 自己的 Cloudflare 帳號（wrangler 沒登入？）"; exit 1; }
CLOUDFLARE_ACCOUNT_ID=$ACC npx wrangler pages deploy out --project-name=youwant-troupe-preview --branch=main --commit-dirty=true
