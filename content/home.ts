import type { Img } from "@/lib/types";
import { works as original } from "./works/original";

// 首頁開場的劇照：2025 年度製作《關於我們回（不了）家這件事》第 3 張
// （四位演員擠在一起大笑，客戶自己 2026 年的主視覺拼貼也選了這張）。要換就改這裡。
const unableToGoHome = original.find((w) => w.slug === "unable-to-go-home");
export const heroPhoto: Img = unableToGoHome!.photos[2];
export const heroPhotoAlt = "《關於我們回（不了）家這件事》劇照：四位演員坐在一起大笑";

// 首頁「精選代表作」：填作品的網址代稱（slug），順序就是首頁的順序。
// ⚠️ 2026-12-16 劇團的訊息寫了「精選作品名單及排序：」但後面是空的，這 6 件是暫定的（四個分類都有、以近三年為主），等劇團給名單再換。
export const featured: string[] = ["rain-letter", "unable-to-go-home", "keelung-400", "daxi-festival", "qidu-town", "teacher-training-program"];
