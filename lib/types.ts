// 全站資料的型別。內容本身在 content/ 底下。

/** 一張圖：ImageKit 網址＋原始尺寸（尺寸用來預留版面，圖載入前頁面不會跳動） */
export type Img = { src: string; w: number; h: number };

export type CategoryKey = "original" | "activity" | "education";
export type SubKey = "local" | "youth" | "family" | "events" | "child" | "community" | "workshop";

/** 一個作品（一齣戲、一場活動、一期課程） */
export type Work = {
  /** 網址代稱：/works/<category>/<slug>/，同一個分類裡不可重複，上線後不要改（會變成死連結） */
  slug: string;
  category: CategoryKey;
  sub: SubKey;
  /** 演出年份。多年演出就列多個，卡片顯示成區間（2016-2018） */
  years: number[];
  /** 標題上方的小標（例：年度製作） */
  kicker?: string;
  title: string;
  /** 標題下方的合作單位（例：ft.中華民國傳統民俗文化協會） */
  byline?: string;
  /** 列表卡片用的封面 */
  cover: Img;
  /** 作品頁最上方的主圖，沒填就用封面 */
  hero?: Img;
  /** 演出歷程／活動歷程（顯示成票根）。空一行代表另一場次 */
  scheduleTitle?: string;
  schedule?: string;
  /** 簡介與演職員名單。空一行分段；「職稱｜名字」連續好幾行會排成名單 */
  about: string;
  /** 分欄顯示的名單區塊（舊站只有兩個作品用到） */
  columns?: string[];
  /** 分欄區塊之後的文字 */
  aboutAfter?: string;
  videoTitle?: string;
  /** 影片頁網址：YouTube（watch?v=…）或 Facebook 影片頁 */
  videos?: string[];
  photos: Img[];
  /** 對應的舊站位置，查證用 */
  legacy?: string;
};

export type TimelineYear = { years: string[]; items: { title: string; detail?: string }[] };

export type Member = { name: string; role: string; photo: Img };
