// 正式網址。預覽站（Cloudflare Pages）建置時也用這個，分享預覽與 canonical 才會指回正式站。
export const SITE_URL = "https://youwanttroupe.com";

// SITE_PREVIEW=1 建置出來的是預覽站：整站 noindex、robots.txt 全擋
export const IS_PREVIEW = process.env.SITE_PREVIEW === "1";
