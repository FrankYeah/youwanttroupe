# 慾望劇團官網：給 AI 的說明

客戶：慾望劇團（基隆在地劇團，2004 年成立）。Frank 代為維護。內容維護方式見 `README.md`。
搬遷紀錄、原站錯誤修正、要問客戶的事、上線計畫：`../00-plan/MIGRATION-PLAN.md`；設計說明：`../00-plan/DESIGN.md`。

## 一定要知道的

- **`CNAME` 不准動**（連動 GoDaddy 的 DNS）。客戶特別交代過。
- **推到客戶 repo（`origin`）的 `main` 就會部署正式站**（2026-12-23 上線）。Pages Source 要維持「GitHub Actions」：`gh api repos/YouWantTroupe/youwant/pages --jq .build_type` 要是 `workflow`，被改回 `legacy` 時推上去，正式站會變成這份 repo 的 README。
- 正式站是客戶自己的 GitHub Pages（repo `YouWantTroupe/youwant`，remote `origin`，FrankYeah 是協作者、可以推，改 Pages 設定要劇團帳號）。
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
- 圖片：舊站搬來的在客戶的 ImageKit，**網址一定要經過 `lib/ik.ts` 加 `tr=w-…`**：超過約 2500 萬像素的原圖，不帶轉換參數會回 400。
  2026 年的新作品照片沒有 ImageKit 的上傳權限，放在 `public/photos/<slug>/`（800、1600 兩個寬度的 WebP），資料寫 `/photos/<slug>/01.webp`，`lib/ik.ts` 會換成實際檔名並加 `withBase()`。
- 分類（2026-12-16 劇團定案）：四大業務分類 original／showcase／education／brand＋13 個標籤，定義與介紹文字在 `content/categories.ts`（劇團原文）。
  作品網址是 `/works/<slug>/`（不帶分類），`app/works/[key]/` 同時產分類頁與作品頁。
- 英文切換（`components/site/LangSwitch.tsx`）是 Google 網站翻譯，會改寫頁面的文字節點：**會變動的介面只能切 `hidden`，不要改字或卸載**（見 `WorksBrowser`），
  介面固定字用 `components/ui/Bi.tsx` 給中英兩份，英文模式下站內連結整頁重新載入。
  團名與劇名有劇團指定的英文（2026-12-19），表在 `content/glossary.ts`，由 `components/ui/Glossed.tsx` 套用：**新增一個輸出作品文字的地方（標題、副標、內文、場次、圖說）就包一層 `<Glossed>`**，
  漏了英文模式會出現 Google 直譯（「鷄籠」變 Chicken Cage）。只驗得到可見文字：建置後掃 `out/` 裡每個譯名詞，扣掉 `zh-only`、`alt`、`aria-label`、`sr-only` 之後應該是 0 次。
- 自己寫的 CSS 一律放進 `@layer base`／`@layer components`。沒分層的規則會蓋掉所有 Tailwind class（第一版的 `img { height:auto }` 讓 logo 變巨大）。
- 中文斷行照全域規範（`body` 的 keep-all、手機關掉）；標題用 `.title-keep`（手機也只在標點斷，劇名不會從《》中間斷）；
  「48 場」這種數字＋單位在渲染時經過 `keepUnit()`，不要在資料檔裡塞不斷行空格。
- 作品資料的字是客戶原文，不要改字（含客戶自己寫的破折號）。排版問題在渲染層解決。
- 驗收：`npm run check`、`npm run build`、`npm run verify` 三個都要過。整頁截圖（fullPage）會把延遲載入的圖拍成空白，看圖片用視窗截圖。
