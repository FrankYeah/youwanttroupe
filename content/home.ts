import type { Img } from "@/lib/types";
import { works as original } from "./works/original";

// 首頁開場的劇照：2025 年度製作《關於我們回（不了）家這件事》第 3 張
// （四位演員擠在一起大笑，客戶自己 2026 年的主視覺拼貼也選了這張）。要換就改這裡。
const unableToGoHome = original.find((w) => w.slug === "unable-to-go-home");
export const heroPhoto: Img = unableToGoHome!.photos[2];
export const heroPhotoAlt = "《關於我們回（不了）家這件事》劇照：四位演員坐在一起大笑";

// 首頁「精選代表作」：填作品的網址代稱（slug），順序就是首頁的順序。
// 2026-12-19 劇團定案（群組 judiest 10:33）：雨信委託行、關於我們回(不了)家這件事、小灰俠、細姨的颱風夜、鷄籠・基隆世紀饗宴
export const featured: string[] = ["rain-letter", "unable-to-go-home", "little-gray-man", "little-aunt", "keelung-400"];
