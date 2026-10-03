// 正式網址。Cloudflare 預覽站建置時也用這個，分享預覽與 canonical 才會指回正式站。
export const SITE_URL = "https://youwanttroupe.com";

// SITE_PREVIEW=1 建置出來的是預覽站：整站 noindex、robots.txt 全擋
export const IS_PREVIEW = process.env.SITE_PREVIEW === "1";

// 網站掛在哪個路徑底下：正式站是空字串，GitHub 預覽站是 /youwanttroupe（見 next.config.ts）。
// <Link> 會自己加；<img src>、影片、封面這種直接寫路徑的一律寫 withBase("/logo.png")，
// 漏了的話預覽站上那張圖會壞掉，npm run verify 會擋下來。
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const withBase = (path: string) => `${BASE_PATH}${path}`;

// 這一份建置實際放在哪個網址（分享預覽圖、canonical 用）。
// 正式站一律是 SITE_URL；只有預覽站會由部署流程傳 SITE_DEPLOY_URL 進來（GitHub 預覽站要給客戶用 LINE 開，
// 分享預覽圖得指向預覽站自己，正式站在上線前還沒有這張圖）。
export const DEPLOY_URL = (IS_PREVIEW && process.env.SITE_DEPLOY_URL) || SITE_URL;
