# 慾望劇團 You Want Troupe 官網

https://youwanttroupe.com 的原始碼。Next.js 16＋Tailwind CSS 4，建置成純靜態網站，放在 GitHub Pages。
2026-10 從舊版的手寫 HTML 改寫而來，搬遷紀錄與上線計畫在 `../00-plan/MIGRATION-PLAN.md`（這個 repo 外面）。

## 要改內容，改這幾個檔案就好

| 要改什麼 | 檔案 |
|---|---|
| 作品（新增、修改文字、換照片） | `content/works/` 底下對應業務分類的檔案：`original.ts`（原創作品）、`showcase.ts`（多元展演）、`education.ts`（戲劇培育）、`brand.ts`（劇團品牌） |
| 四大業務分類、作品標籤的名稱與介紹文字 | `content/categories.ts`（劇團 2026-12 的 Excel「業務分類與標籤定義」，判斷標準也抄在裡面） |
| 首頁簡介、年表、成員、聯絡資訊 | `content/site.ts` |
| 首頁開場的劇照、首頁「精選代表作」的名單與順序 | `content/home.ts` |
| 首頁開場下面的劇團短片 | `public/video/`（橫式、直式各一支＋各一張封面），檔名寫在 `components/home/StoryVideo.tsx`；換片的轉檔設定寫在那支的檔頭 |
| 英文切換鈕上的介面英文（選單、分類、標籤） | 選單在 `components/site/nav.ts`、分類與標籤在 `content/categories.ts` 的 `en`；作品內文的英文是 Google 自動翻譯，不用維護 |

### 新增一個作品

在對應業務分類的檔案裡複製一個現有的作品貼上，改這些欄位：

- `slug`：網址代稱，只能用小寫英文、數字、連字號，**全站**不能重複，也不能跟分類同名（original、showcase、education、brand）。網址是 `/works/<slug>/`，不帶分類，作品日後換分類網址也不會變。**上線後不要改**，改了舊連結會失效。
- `category`：主要業務分類，一個作品一個。換分類時把整個作品搬到另一個檔案，`category` 一起改。
- `tags`：標籤，至少一個，名稱要跟 `content/categories.ts` 的標籤一字不差（寫錯建置會失敗）。
- `years`：演出年份，多年就列多個（由小到大），卡片會顯示成「2016-2018」。
- `kicker`（標題上方小字，可省略）、`title`、`byline`（標題下方的副標或合作單位，可省略）。
- `cover`、`hero`、`photos`：兩種放法擇一。
  - 放在 ImageKit：貼網址，`w`、`h` 填原圖的寬高（像素）。
  - 放在網站裡（2026 年的新作品都是這樣，照片來自劇團的 Google 雲端）：每張照片轉成寬 800 與 1600 的 WebP，
    存成 `public/photos/<slug>/01-800.webp`、`01-1600.webp`，資料裡寫 `{ src: "/photos/<slug>/01.webp", w: 1600 那張的寬, h: 1600 那張的高 }`。
    轉檔：`magick 原圖.jpg -auto-orient -resize 1600x\> -quality 78 01-1600.webp`，800 那張把 1600 換成 800。
- `scheduleTitle`＋`schedule`：演出歷程，會排成一張票根。空一行代表另一個場次；日期開頭的行會用數字字體。
- `about`：簡介與演職員。空一行分段；連續好幾行「職稱｜名字」會自動排成名單；單獨一行的「■製作名單」「【2026｜…】」「✦ 製作名單」會排成小標；名單上方單獨一行的短字（「慾望劇團」）也會排成小標。
- `videos`：直接貼 YouTube 或 Facebook 的影片網址。

陣列的順序就是列表頁的排列順序（越新越前面）。資料有錯（代稱重複、標籤打錯、圖片沒填尺寸或檔案不在、年份不合理）時建置會直接失敗並說明哪一筆。
新增或刪除作品之後，把 `scripts/verify-build.mjs` 的 `EXPECT_WORKS`（作品總數）一起改。

團員名單在 `content/site.ts` 的 `team`，陣列順序就是頁面順序。新照片裁成 3:4、頭頂留一點牆面，存成 `public/photos/team/<英文名>-800.webp`、`-1600.webp`（轉檔同上），頁面會自動變黑白。

### 英文切換

頁首的「EN」按鈕用 Google 網站翻譯把整頁轉成英文（跟基隆市文化觀光局網站同一種做法），劇團更新中文內容之後英文自動跟著有。
人名、劇名是機器直譯；需要人工校對的部分，日後可以另做英文頁。做法與限制寫在 `components/site/LangSwitch.tsx` 檔頭。

## 不能動的地方

- **根目錄的 `CNAME`**：網域 youwanttroupe.com 綁在這裡，跟 GoDaddy 的 DNS 連動，刪了網站就會斷。
- 已上線作品的 `slug`（理由同上）。
- `public/photos/` 底下的檔名：作品資料直接指到這些檔案。
- `public/` 底下那 14 個舊網址的 `.html`（`groupPerson.html` 這種）：舊網址的轉址頁，由 `scripts/gen-legacy-redirects.mjs` 產生。

## 指令

```bash
npm ci              # 第一次裝套件
npm run dev         # 本機預覽 http://localhost:3000
npm run build       # 建置到 out/
npm run verify      # 建置後檢查：全站連結、舊網址轉址、404、必要檔案
npm run check       # lint＋型別檢查
npm run deploy:preview   # 部署預覽站（Frank 的 Cloudflare，整站不給收錄）
```

推到 `main` 會由 GitHub Actions 自動建置、跑 `verify`、部署到 GitHub Pages（`.github/workflows/deploy.yml`）。
任何一步失敗都不會部署，線上維持上一版。

同一份流程也跑在 Frank 的 repo `FrankYeah/youwanttroupe`：那是給劇團看新版的預覽站 https://frankyeah.github.io/youwanttroupe/
（網站掛在 `/youwanttroupe` 子路徑底下、整站不給收錄）。流程看 Pages 的網址自己判斷是正式站還是預覽站，不用改設定。

⚠️ 這段只在 repo 的 Settings → Pages → Source 是「GitHub Actions」時成立。還是「Deploy from a branch」的時候推到 `main`，
GitHub 會直接把 `main` 根目錄（這份 README 與原始碼）當網站發出去。切換步驟與現況見 `../00-plan/MIGRATION-PLAN.md` 第八節。
