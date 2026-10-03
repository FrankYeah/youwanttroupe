# 慾望劇團官網：給 AI 的說明

客戶：慾望劇團（基隆在地劇團，2004 年成立）。Frank 代為維護。內容維護方式見 `README.md`。
搬遷紀錄、原站錯誤修正、要問客戶的事、上線計畫：`../00-plan/MIGRATION-PLAN.md`；設計說明：`../00-plan/DESIGN.md`。

## 一定要知道的

- **`CNAME` 不准動**（連動 GoDaddy 的 DNS）。客戶特別交代過。
- **推到客戶 repo（`origin`）的 `main` 之前先確認 Pages Source 已經是「GitHub Actions」**（`gh api repos/YouWantTroupe/youwant/pages --jq .build_type` 要是 `workflow`，`legacy` 就是還沒切）。沒切就推，正式站會變成這份 repo 的 README。順序見 README「指令」最後一段。
- 正式站是客戶自己的 GitHub Pages（repo `YouWantTroupe/youwant`，remote `origin`，Frank 只有讀取權）。
  給客戶看的預覽站是 Frank 的 GitHub repo `FrankYeah/youwanttroupe`（remote `frank`，`git push frank rebuild:main` 就部署到
  https://frankyeah.github.io/youwanttroupe/）；另有一個給 Frank 自己看的 Cloudflare 預覽站（`npm run deploy:preview`）。
  ⚠️ Cloudflare 預覽站對影片的分段請求一律回 200（2026-10-04 實測，GitHub Pages 回 206），iPhone 的 Safari 要 206 才播得了影片，
  所以要在手機上看首頁短片、或要傳給別人看，一律用 GitHub 預覽站。
  客戶的 GitHub 帳密不由 AI 輸入；需要客戶帳號的操作請 Frank 自己登入。
- **GitHub 預覽站掛在 `/youwanttroupe` 子路徑底下**：`<Link>` 會自己加前綴，直接寫路徑的（`<img src>`、影片、封面、metadata 的圖示）
  一律經過 `lib/site.ts` 的 `withBase()`。漏了只有預覽站會壞（本機 `npm run dev` 在根目錄，看不出來），
  用 `NEXT_PUBLIC_BASE_PATH=/youwanttroupe SITE_PREVIEW=1 SITE_DEPLOY_URL=https://frankyeah.github.io/youwanttroupe` 建置後 `npm run verify` 會擋；
  本機要開子路徑的版本，用根目錄 `.claude/launch.json` 的 `youwant-subpath`（http://localhost:4174/youwanttroupe/）。
- 首頁短片（`components/home/StoryVideo.tsx`）：桌機只載橫式、手機只載直式，捲到才下載。原始檔、每一句的出處在 `../video/README.md`。
- 圖片全在客戶的 ImageKit。**網址一定要經過 `lib/ik.ts` 加 `tr=w-…`**：超過約 2500 萬像素的原圖，不帶轉換參數會回 400。
- 自己寫的 CSS 一律放進 `@layer base`／`@layer components`。沒分層的規則會蓋掉所有 Tailwind class（第一版的 `img { height:auto }` 讓 logo 變巨大）。
- 中文斷行照全域規範（`body` 的 keep-all、手機關掉）；標題用 `.title-keep`（手機也只在標點斷，劇名不會從《》中間斷）；
  「48 場」這種數字＋單位在渲染時經過 `keepUnit()`，不要在資料檔裡塞不斷行空格。
- 作品資料的字是客戶原文，不要改字（含客戶自己寫的破折號）。排版問題在渲染層解決。
- 驗收：`npm run check`、`npm run build`、`npm run verify` 三個都要過。整頁截圖（fullPage）會把延遲載入的圖拍成空白，看圖片用視窗截圖。
