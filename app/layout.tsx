import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Big_Shoulders_Stencil, Noto_Sans_TC } from "next/font/google";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { LangRuntime } from "@/components/site/LangSwitch";
import { DEPLOY_URL, IS_PREVIEW, withBase } from "@/lib/site";
import "./globals.css";

// 中文：標題用思源黑體 900（品牌的剪紙粗字），內文在蘋果裝置用系統的蘋方、其他裝置才下載這套的切片
const notoSans = Noto_Sans_TC({ variable: "--font-noto-sans-tc", weight: ["400", "700", "900"], preload: false, display: "swap" });
// 年份與英文：窄體 Big Shoulders，大數字用 Stencil（模板鏤空）版
const bigShoulders = Big_Shoulders({ variable: "--font-big-shoulders", subsets: ["latin"], axes: ["opsz"], display: "swap" });
const bigShouldersStencil = Big_Shoulders_Stencil({ variable: "--font-big-shoulders-stencil", subsets: ["latin"], weight: "800", display: "swap" });

const DESCRIPTION =
  "慾望劇團是基隆的在地劇團，致力推廣基隆戲劇藝文，我們擅長挖掘在地故事並改編成戲劇演出，也時常著力於作品與在地的連結，利用在地特色、文化等，融入我們的表演；每年我們也固定有兒童劇、小型環境劇場演出，皆以基隆環境、文化、人文議題等進行編創。";

// SEO：標題、描述、關鍵字照舊站首頁；分享圖改成絕對網址（舊站寫相對路徑，Facebook 抓不到）
export const metadata: Metadata = {
  metadataBase: new URL(DEPLOY_URL),
  title: { default: "慾望劇團 You Want Troupe", template: "%s｜慾望劇團 You Want Troupe" },
  description: DESCRIPTION,
  keywords: ["慾望", "慾望劇團", "劇團", "基隆劇團", "基隆戲劇", "基隆舞台劇", "You Want", "Desire"],
  openGraph: {
    siteName: "慾望劇團 You Want Troupe",
    type: "website",
    locale: "zh_TW",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "慾望劇團 You Want Troupe" }],
  },
  twitter: { card: "summary_large_image" },
  // 圖示路徑 Next 不會自己加子路徑前綴（分享圖會，因為它跟著 metadataBase）
  icons: { icon: [{ url: withBase("/favicon.ico"), sizes: "48x48" }, { url: withBase("/icon.png"), type: "image/png", sizes: "512x512" }], apple: withBase("/apple-touch-icon.png") },
  formatDetection: { telephone: false },
  // 預覽站不給收錄（見 app/robots.ts 與 scripts/deploy-preview.sh）
  ...(IS_PREVIEW ? { robots: { index: false, follow: false } } : {}),
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#120c0a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant-TW" className={`${notoSans.variable} ${bigShoulders.variable} ${bigShouldersStencil.variable}`}>
      <body>
        <a href="#main" className="sr-only z-50 bg-paper px-4 py-2 text-plate focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
          跳到主要內容
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <LangRuntime />
      </body>
    </html>
  );
}
