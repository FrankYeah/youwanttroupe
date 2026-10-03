import type { Img } from "@/lib/types";
import { works as originalLocal } from "./works/original-local";

// 首頁開場的劇照：2025 年度製作《關於我們回（不了）家這件事》第 3 張
// （四位演員擠在一起大笑，客戶自己 2026 年的主視覺拼貼也選了這張）。要換就改這裡。
const unableToGoHome = originalLocal.find((w) => w.slug === "unable-to-go-home");
export const heroPhoto: Img = unableToGoHome!.photos[2];
export const heroPhotoAlt = "《關於我們回（不了）家這件事》劇照：四位演員坐在一起大笑";
