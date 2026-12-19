// 有固定英文的名稱（2026-12-19 劇團在群組給的，judiest 10:33）。
// 英文模式下，頁面上出現這些字的地方一律顯示這裡的英文、不交給 Google 翻譯（Google 會把「鷄籠」翻成 Chicken Cage、團名直譯成 Desire）。
// 其餘文字照樣由 Google 翻譯。套用在 components/ui/Glossed.tsx，要加新的名稱就在這裡加一列。
// 劇團原文「NuannuanTown」少一個空格，照其他小鎮的寫法補成「Nuannuan Town」（明確的漏字，已在回報裡告知）。
export const glossary: { zh: string[]; en: string }[] = [
  { zh: ["慾望劇團"], en: "You Want Troupe" },
  { zh: ["雨信委託行"], en: "Letter of Keelung Rain" },
  { zh: ["關於我們回（不了）家這件事", "關於我們回(不了)家這件事"], en: "No Way (Left) Home" },
  { zh: ["小灰俠"], en: "A Fantasy Journey in Keelung Ghost Festival" },
  { zh: ["細姨的颱風夜"], en: "A Stormy Night at the Paramour's" },
  { zh: ["中正小鎮"], en: "Zhong Zheng Town" },
  { zh: ["安樂小鎮"], en: "Anle Town" },
  { zh: ["暖暖小鎮"], en: "Nuannuan Town" },
  { zh: ["七堵小鎮"], en: "Qidu Town" },
  { zh: ["大溪大禧"], en: "DAXI DAXI REVIVAL" },
  // 2026-12-19 11:01 judiest 補的兩個（回 10:51 小野問的那題）。書名號在名稱中間，所以整串連書名號一起寫
  { zh: ["《鷄籠・基隆》世紀饗宴"], en: "Jilong to Keelung: A 400th Anniversary Gala" },
  { zh: ["劇場盛宴"], en: "Theatre Gala" },
];
