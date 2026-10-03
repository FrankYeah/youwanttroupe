# 慾望劇團 You Want Troupe 官網

https://youwanttroupe.com 的原始碼。Next.js 16＋Tailwind CSS 4，建置成純靜態網站，放在 GitHub Pages。
2026-10 從舊版的手寫 HTML 改寫而來，搬遷紀錄與上線計畫在 `../00-plan/MIGRATION-PLAN.md`（這個 repo 外面）。

## 要改內容，改這幾個檔案就好

| 要改什麼 | 檔案 |
|---|---|
| 作品（新增、修改文字、換照片） | `content/works/` 底下對應分類的檔案（例：在地作品是 `original-local.ts`） |
| 首頁簡介、年表、成員、聯絡資訊 | `content/site.ts` |
| 三大分類的名稱與一句說明 | `content/categories.ts` |
| 首頁開場的劇照 | `content/home.ts` |
| 首頁開場下面的劇團短片 | `public/video/`（橫式、直式各一支＋各一張封面），檔名寫在 `components/home/StoryVideo.tsx`；換片的轉檔設定寫在那支的檔頭 |

### 新增一個作品

在對應分類的檔案裡複製一個現有的作品貼上，改這些欄位：

- `slug`：網址代稱，只能用小寫英文、數字、連字號，同一個分類裡不能重複。**上線後不要改**，改了舊連結會失效。
- `years`：演出年份，多年就列多個（由小到大），卡片會顯示成「2016-2018」。
- `kicker`（標題上方小字，可省略）、`title`、`byline`（合作單位，可省略）。
- `cover`、`hero`、`photos`：圖片放在 ImageKit，`w`、`h` 填原圖的寬高（像素）。
- `scheduleTitle`＋`schedule`：演出歷程，會排成一張票根。空一行代表另一個場次；日期開頭的行會用數字字體。
- `about`：簡介與演職員。空一行分段；連續好幾行「職稱｜名字」會自動排成名單。
- `videos`：直接貼 YouTube 或 Facebook 的影片網址。

陣列的順序就是列表頁的排列順序（越新越前面）。資料有錯（代稱重複、圖片沒填尺寸、年份不合理）時建置會直接失敗並說明哪一筆。

## 不能動的地方

- **根目錄的 `CNAME`**：網域 youwanttroupe.com 綁在這裡，跟 GoDaddy 的 DNS 連動，刪了網站就會斷。
- 已上線作品的 `slug`（理由同上）。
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
