# 分享預覽圖（public/og.jpg）

Facebook、LINE 分享首頁時顯示的 1200×630 圖。構圖跟首頁開場一樣（漸層光區＋黑框＋標語＋斜切劇照）。

要重出（例如換劇照）：改 `og.html` 裡的照片網址，然後在 site/ 底下跑

```bash
B=$(ls -d ~/Library/Caches/ms-playwright/chromium_headless_shell-*/chrome-headless-shell-mac-*/chrome-headless-shell | tail -1)
"$B" --headless --hide-scrollbars --disable-gpu --force-device-scale-factor=1 --allow-file-access-from-files --virtual-time-budget=15000 --screenshot=/tmp/og.png --window-size=1200,630 "file://$PWD/scripts/og/og.html"
```

再把 /tmp/og.png 轉成 JPG（品質 86）存成 public/og.jpg。
