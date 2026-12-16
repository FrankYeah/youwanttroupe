// 原創作品。2026-12-16 照劇團的 Excel 改成新分類（四大業務分類＋標籤），從舊站轉出的 8 個檔重組成 4 個。
// 之後新增、修改作品直接改這個檔案；分類、標籤的定義在 content/categories.ts。

import type { Work } from "@/lib/types";

// 陣列順序就是列表頁的排列順序：越新越前面
export const works: Work[] = [
  {
    slug: "dark-mahjong",
    category: "original",
    tags: ["讀劇演出", "台語作品"],
    years: [2026],
    title: "《無光的牌桌》",
    cover: { src: "/photos/dark-mahjong/01.webp", w: 1600, h: 1419 },
    scheduleTitle: "演出歷程",
    schedule: `基隆表演藝術中心島嶼實驗劇場
11/14 (六) 14:30
11/14 (六) 19:30`,
    about: `父親從未對我們說過的話，卻留在一張張麻將桌之間。

一名女兒在整理老屋時，意外翻出父親留下的麻將牌與筆記本。那些記錄著牌局輸贏的文字，竟藏著她從未認識的父親。巷弄深處的三合院裡，一間名為「荔竹居」的賭間，聚集了一群各自懷抱心事的人。退休後的修南，在麻將碰撞聲、閒談與笑鬧之間，尋找生活中逐漸失去的位置。
慾望劇團原創作品《無光的牌桌》，以庶民賭間文化為背景，細膩描繪中年世代的孤獨、家庭關係與難以言說的情感，透過女兒回望父親生命的歷程，探問那些不曾被理解的人生，以及親人之間未能說出口的話。

■製作名單

製作人｜黃品文
文本編創｜郭宸瑋、黃品文
導演｜黃品文
讀劇演員｜賴震澤、許騎凱、游博凱、鄭孟庭、邵芷耘、何宜珊、楊紘堉
技術統籌｜楊尹寧
平面設計｜十一
排練助理｜林顥原`,
    photos: [
      { src: "/photos/dark-mahjong/01.webp", w: 1600, h: 1419 },
      { src: "/photos/dark-mahjong/02.webp", w: 1600, h: 1076 },
      { src: "/photos/dark-mahjong/03.webp", w: 1600, h: 1194 },
      { src: "/photos/dark-mahjong/04.webp", w: 1600, h: 1048 },
      { src: "/photos/dark-mahjong/05.webp", w: 1600, h: 934 },
      { src: "/photos/dark-mahjong/06.webp", w: 1600, h: 1102 },
      { src: "/photos/dark-mahjong/07.webp", w: 1600, h: 1079 },
      { src: "/photos/dark-mahjong/08.webp", w: 1600, h: 901 },
    ],
    // 2026-12-16 劇團 Excel「2026 作品新增與修改」新增
  },
  {
    slug: "mountain-school",
    category: "original",
    tags: ["兒童劇", "舞台劇", "台語作品"],
    years: [2026],
    title: "《山林國小無相𫝛》",
    cover: { src: "/photos/mountain-school/01.webp", w: 1600, h: 1491 },
    scheduleTitle: "演出歷程",
    schedule: `2026
10/16 (五) 信義國小
10/19 (一) 七堵國小
11/09 (一) 深美國小`,
    about: `故事從轉學生果子狸「阿果」來到山林國小開始。喜歡運動的野兔「跳跳」、熱愛粉紅色又擅長料理的野豬「豪哥」、一讀起書就忘記周遭世界的猴子「小博士」……每個人都跟阿果想像的不一樣！每個人都有著獨特的個性與專長。從日常校園生活到充滿挑戰的山林探險，阿果逐漸打破既有的刻板印象，也重新發現自己的價值。

改編自慾望劇團原創兒童劇《森林國小不一樣》，結合活潑的歌舞、趣味的動物角色與冒險故事，將性別平等、尊重差異及自我認同等議題融入戲劇，讓孩子在親近本土語言的同時，學習欣賞彼此的不同，勇敢成為獨一無二的自己。

■製作名單

製作人｜黃品文
編劇／台語轉譯｜楊紘堉
導演／台語指導｜許騎凱
台語顧問｜廖秀齡
詞曲｜黃品文
歌曲編曲｜張丞雅
平面設計｜王奕蘋
演員｜鄭孟庭、游博凱、林澤宏、邱任庭、邵芷耘
排練助理｜林顥原
技術統籌｜兆冠國際有限公司
影像紀錄｜白日夢島`,
    photos: [
      { src: "/photos/mountain-school/01.webp", w: 1600, h: 1491 },
      { src: "/photos/mountain-school/02.webp", w: 1600, h: 970 },
      { src: "/photos/mountain-school/03.webp", w: 1600, h: 1200 },
      { src: "/photos/mountain-school/04.webp", w: 1600, h: 1419 },
      { src: "/photos/mountain-school/05.webp", w: 1600, h: 1200 },
      { src: "/photos/mountain-school/06.webp", w: 1600, h: 1148 },
    ],
    // 2026-12-16 劇團 Excel「2026 作品新增與修改」新增
  },
  {
    slug: "rain-letter",
    category: "original",
    tags: ["舞台劇", "台語作品"],
    years: [2016, 2017, 2018, 2026],
    kicker: "年度製作",
    title: "基隆故事系列《雨信委託行》",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/year-cover/06_CjLSF9JGDKbq.jpg", w: 4854, h: 3236 },
    scheduleTitle: "演出歷程",
    schedule: `2016年 小劇場版首演
基隆文化中心島嶼實驗劇場
11/18（五）19:30
11/19（六）14:30/19:30
11/20（日）14:30

2017年 大舞台版首演
基隆文化中心演藝廳
11/17（五）19:30
11/18（六）19:30

2018年 感動加演
基隆文化中心演藝廳
09/29（六）19:30

2018年 新竹縣政府文化局演藝廳
10/06（六）14:30

2026
國立臺灣藝術教育館 南海劇場
09/05 (六) 19:30
09/06 (日) 14:30`,
    about: `1969年，全民瘋紅葉少棒之餘，在基隆的雨信委託行正是忙得不可開交的全盛時期，裡面什麼東西都有賣、什麼人都會來｜來批貨的台北頭家、隨便看看的散客、來抓貨的警總、有錢的田腳仔，甚是還有酒店小姐騙潘仔來買舶來品，而碼頭邊也常常上演著不為人知的秘密行動，若你剛好有幾顆「五爪蘋果」，可能會好處理一些！跑船的順ㄟ年紀輕輕就來基隆工作，不諳世故就是一個憨大呆，姐夫正是經營雨信委託行的阿通，兩人如何一起面對委託行裡發生的有趣爆笑的事情呢？

一場雨中來了一封思鄉的信，因國共內戰而隨政府撤退來台的山東老兵邢福三，當初堅信三、五年就可以反攻大陸，沒想到卻已經四十年沒回家了，不能直接寄信到老家，只好悄悄委託船員到香港幫忙寄信，等待總是漫長，不知會是消息先到還是眼睛先闔上了，台灣女兒雨巧將會怎樣面對這件事情？
讓慾望劇團帶我們一同回到1969-1987年的基隆，重溫你小時候，或是你爸爸媽媽那個年代的故事吧！

製作人/編導｜黃品文
演員｜賴震澤、李承鴻、黃鈺賢、陳紅名、楊紘堉、莊政衡、許騎凱、施恩、李翰儒、林詠萱、黃敬恩、鄭孟庭、韓佩樺、陳芝穎、高允文、李崇維、陳禹睿
舞台設計｜高豪杰
服裝/造型設計｜徐英祥
燈光設計/燈光技術指導｜陳俊佑
音樂設計｜陳俊昇
平面設計｜葉雨涵 王鈺汝
舞台監督｜楊尹寧
舞台技術指導｜許哲瑋 祁浩
影像製作｜白日夢島工作室
執行製作｜游喻仁
導演助理/道具｜葉智凱
宣傳助理｜林士傑

■2026製作名單

製作人、編導｜黃品文
演員｜何宜珊、吳驊恩、風如芳、張家齊、許騎凱、游博凱、劉紹群、鄭孟庭、賴震澤、蘇俊瑋
舞台設計｜趙鈺涵
燈光設計暨技術指導｜葉禹廷
音樂設計｜陳俊昇
造型設計暨服化執行｜盧詩澐
舞台監督｜楊尹寧
音場設計｜藍圖整合行銷
執行製作、行銷統籌｜郭晉銘
社群行銷｜林佳慧
排練助理｜蘇吉安
主視覺設計｜葉雨涵
平面攝影｜林育全
演出紀錄｜白日夢島工作室
兒童演員｜周亮熙、許恩碩
主辦單位｜慾望劇團
贊助單位｜臺北市政府文化局`,
    videos: ["https://www.youtube.com/watch?v=GjqWKzuCS6Y"],
    photos: [
      { src: "/photos/rain-letter-2026/01.webp", w: 1600, h: 1066 },
      { src: "/photos/rain-letter-2026/02.webp", w: 1600, h: 1067 },
      { src: "/photos/rain-letter-2026/03.webp", w: 1600, h: 1067 },
      { src: "/photos/rain-letter-2026/04.webp", w: 1600, h: 1067 },
      { src: "/photos/rain-letter-2026/05.webp", w: 1600, h: 1066 },
      { src: "/photos/rain-letter-2026/06.webp", w: 1600, h: 1067 },
      { src: "/photos/rain-letter-2026/07.webp", w: 1600, h: 1067 },
      { src: "/photos/rain-letter-2026/08.webp", w: 1600, h: 1066 },
      { src: "/photos/rain-letter-2026/09.webp", w: 1600, h: 1067 },
      { src: "/photos/rain-letter-2026/10.webp", w: 1600, h: 1067 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/water-envelop/_____1_S3uEH1OX6rJ5.jpg", w: 960, h: 540 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/water-envelop/_____2_ZvXi4aaCVwV9.jpg", w: 960, h: 540 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/water-envelop/_____3_OKJHIMH6l0HF.jpg", w: 960, h: 540 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/water-envelop/_____4_nZDT64v8sW3B.jpg", w: 960, h: 540 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/water-envelop/_____5_ohR-L4YTwJe9.jpg", w: 1793, h: 1196 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/water-envelop/_____6_JTLGnNQD7KRv.jpg", w: 1805, h: 1204 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/water-envelop/_____7_RlJiYonBVtYC.jpg", w: 1821, h: 1214 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/water-envelop/_____8_rtmd32iqTbhn.jpg", w: 1080, h: 1078 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/water-envelop/_____9_3y7gRyASPWb.jpg", w: 1080, h: 1080 },
    ],
    legacy: "originalProductLocal.html#popup4",
  },
  {
    slug: "small-water-droplets",
    category: "original",
    tags: ["兒童劇", "舞台劇"],
    years: [2023, 2024, 2025, 2026],
    kicker: "環保兒童劇",
    title: "《小水滴哭什麼？》",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/small-water-droplets/%E5%B0%8F%E6%B0%B4%E6%BB%B4-8_rJ_HeU-9i.jpg?updatedAt=1707383249443", w: 2048, h: 1663 },
    scheduleTitle: "演出歷程",
    schedule: `2023年
04/02 (日) 海洋廣場 (童話藝術節)
04/14 (五) 信義國小
05/09 (二) 七堵國小
11/11 (六)、11/12 (日) 海洋科技博物館 (臺灣科學節)

2024年
4/4 (四) 城際轉運站（基隆童話藝術節）
＊基隆海洋故事＋小水滴哭什麼？
4/10 (三) 建德國小
6/21 (五) 深美國小

2025
05/23 (五) 暖西國小
06/27 (五) 長樂國小

2026
06/26 (五) 信義國小
06/30 (二) 成功國小`,
    about: `由環保署繪本改編的兒童劇《小水滴哭什麼？》，讓小朋友透過「小水滴」的旅程，認識日常生活中非常重要的「水」，也在旅程中看到潔白的冰山姊姊、熱情的海水爺爺以及活力四射的雨水哥哥，認識水資源的重要並學習如何保護水資源。

製作人｜黃品文
導演｜黃品文
演員｜
2023年 鄭孟庭、游博凱、陳巧蓁、吳亦展、郭宸瑋
2024年 鄭孟庭、游博凱、陳巧蓁、郭宸瑋
編曲｜張丞雅
服裝設計｜盧詩澐`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/small-water-droplets/%E5%B0%8F%E6%B0%B4%E6%BB%B4-1_c_SJCYzlq.jpg?updatedAt=1707383251091", w: 2048, h: 1750 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/small-water-droplets/%E5%B0%8F%E6%B0%B4%E6%BB%B4-2_Od5h6dxuP.jpg?updatedAt=1707383248298", w: 1477, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/small-water-droplets/%E5%B0%8F%E6%B0%B4%E6%BB%B4-3_1LjQBuNwu.jpg?updatedAt=1707383250435", w: 2048, h: 1295 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/small-water-droplets/%E5%B0%8F%E6%B0%B4%E6%BB%B4-4_ZYWpKEhXo.jpg?updatedAt=1707383253060", w: 1331, h: 1019 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/small-water-droplets/%E5%B0%8F%E6%B0%B4%E6%BB%B4-5_51c0Aazon.jpg?updatedAt=1707383252533", w: 2048, h: 1364 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/small-water-droplets/%E5%B0%8F%E6%B0%B4%E6%BB%B4-6_CUzKYxxrr.jpg?updatedAt=1707383252343", w: 2048, h: 1525 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/small-water-droplets/%E5%B0%8F%E6%B0%B4%E6%BB%B4-7_jEG1JxNl2.jpg?updatedAt=1707383252727", w: 1347, h: 929 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/small-water-droplets/%E5%B0%8F%E6%B0%B4%E6%BB%B4-8_rJ_HeU-9i.jpg?updatedAt=1707383249443", w: 2048, h: 1663 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/small-water-droplets/%E5%B0%8F%E6%B0%B4%E6%BB%B4-9_YRt4nTuRi.jpg?updatedAt=1707383248627", w: 2048, h: 1612 },
    ],
    legacy: "originalProductParent.html#popup5",
  },
  {
    slug: "white-rice-jar-immortal",
    category: "original",
    tags: ["兒童劇", "台語作品", "舞台劇"],
    years: [2025],
    title: "《白米甕神仙》台語兒童劇",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/White%20Rice%20Jar%20Immortal/IMG_2244_O1G2deLri.jpg", w: 2048, h: 1403 },
    scheduleTitle: "活動歷程",
    schedule: `臺灣科學節 國立海洋科技博物館5樓階梯舞台
11/15 (六)
11/16 (日)

校園專場
11/11 (二) 中興國小
11/14 (五) 暖西國小
11/15 (五) 成功國小
11/26 (三) 建德國小`,
    about: `慾望推出第二齣台語兒童劇《白米甕神仙》。台語不只是溝通的工具，更是承載在地文化與故事的載體。我們延續去年的初衷，致力打造一個「台語友善環境」，讓孩子在觀戲過程中，自然而然地感受母語的溫度。期許透過戲劇的魔力，讓說台語從「課堂上的學習」，變回「生活中的日常」。故事從「白米甕」的傳說開始，善良的神仙因人類貪心而消失，更誕生了反派烏雄王。有點沒自信的阿仁 和充滿正義感的ㄚ頭，被神仙使者花貓貓 選中，必須啟程尋找「善良、智慧、勇氣」三種力量，學習相信自己、保護環境，並找出擊敗烏雄王的方法！

製作人：黃品文
原創編劇：邱融
劇本改編：楊紘堉、黃品文
導演／台語指導：許騎凱
台語顧問：廖秀齡
歌曲製作：張丞雅
服裝設計：盧詩澐
平面設計：葉雨涵
舞蹈編排：李胤碩
排練助理：王詠騰
執行助理：林顥原
演員：張家齊、鄭孟庭、游博凱、郭宸瑋
技術統籌：兆冠國際有限公司
影像記錄：白日夢島工作室`,
    videos: ["https://www.youtube.com/watch?v=e2lzPXlKuEs"],
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/White%20Rice%20Jar%20Immortal/IMG_2196_qQCTXge19K.jpg", w: 2048, h: 1729 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/White%20Rice%20Jar%20Immortal/IMG_2250_iDEv-F61r.jpg", w: 2048, h: 1525 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/White%20Rice%20Jar%20Immortal/IMG_2185_l1GPzfCNGD.jpg", w: 2048, h: 1700 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/White%20Rice%20Jar%20Immortal/IMG_2244_O1G2deLri.jpg", w: 2048, h: 1403 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/White%20Rice%20Jar%20Immortal/IMG_2240_8nLC3Nk8F.jpg", w: 2048, h: 1201 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/White%20Rice%20Jar%20Immortal/IMG_2238_k0uGOR4cu.jpg", w: 2048, h: 1847 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/White%20Rice%20Jar%20Immortal/IMG_2215_nuUUNElvL.jpg", w: 2048, h: 1501 },
    ],
    legacy: "originalProductParent.html#popup8",
  },
  {
    slug: "dragon-ball-island",
    category: "original",
    tags: ["兒童劇", "台語作品", "舞台劇"],
    years: [2024, 2025],
    title: "《龍珠島的守護神獸》台語兒童劇",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/dragon_ball_island/%E5%B0%81%E9%9D%A2_terH5ZYR8Q.jpg?updatedAt=1737646021105", w: 3637, h: 2227 },
    scheduleTitle: "活動歷程",
    schedule: `2025年
04/03 (四)
童話藝術節 國門廣場
08/09 (六)
山海藝術節 國立海洋科技博物館 碧水巷廣場

2024年
11/02 (六)、11/03 (日) 海科館
11/05 (二) 碇內國小
11/08 (五) 深澳國小
11/13 (三) 長樂國小`,
    about: `台語一直是慾望劇團重視的表達方式，我們期待透過戲劇打造台語友善環境，讓孩子樂於接觸、表達與訴說，並能無負擔的開口說台語，讓台語成為日常生活的一部分、感受語言與戲劇之美。
「龍珠島」是指台灣東北方的基隆嶼，因台灣的形狀像一條龍，基隆嶼就像是神龍吐出的龍珠一樣。從不同角度看基隆嶼會看見形似飛龍、長毛象、犀牛、鯨魚的形狀，他們就像是島上的四大守護神獸，於是創造出這齣傳說故事。
隨著傳唱神龍故事的〈龍珠謠〉漸漸被遺忘，四神獸也跟著沉睡不醒，觀眾隨著劇中主角大明尋回被遺忘的「台語」與〈龍珠謠〉記憶，神龍及四神獸才能獲得力量，繼續將故事傳唱下去。

製作人：黃品文
編 劇：楊紘堉
導演/台語指導：許騎凱
台語顧問：廖秀齡
歌曲製作：陳則皞
服裝設計：盧詩澐
平面設計：林育全
排練助理：游博凱
演員：鄭孟庭、黃鈺賢、黃秋容、吳亦展、張家齊
技術統籌：兆冠國際有限公司
影像紀錄：白日夢島工作室

*本計畫獲「文化部國家語言整體發展方案」支持`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/dragon_ball_island/PXL_20241103_065516258_w1tUzoET5.jpg?updatedAt=1737646021466", w: 3866, h: 2175 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/dragon_ball_island/PXL_20241103_064830165_K8yPW40Oi.jpg?updatedAt=1737646021376", w: 3498, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/dragon_ball_island/PXL_20241103_070726996_EiNvVrKWBW.jpg?updatedAt=1737646021064", w: 4032, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/dragon_ball_island/PXL_20241103_063000554_tkaJ1fcB0N.jpg?updatedAt=1737646021008", w: 4032, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/dragon_ball_island/PXL_20241103_051107150_xm6A6a6bx.jpg?updatedAt=1737646020985", w: 3139, h: 2211 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/dragon_ball_island/PXL_20241103_063859758_foxBHSKxW.jpg?updatedAt=1737646020970", w: 3341, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/dragon_ball_island/PXL_20241103_051339369_IJij2jDlA.jpg?updatedAt=1737646020884", w: 3064, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/dragon_ball_island/PXL_20241103_061752812_McHt45ebF.jpg?updatedAt=1737646018006", w: 2292, h: 1476 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/dragon_ball_island/PXL_20241103_061415207_Vdt998X9q.jpg?updatedAt=1737646017943", w: 1940, h: 1329 },
    ],
    legacy: "originalProductParent.html#popup7",
  },
  {
    slug: "unable-to-go-home",
    category: "original",
    tags: ["舞台劇"],
    years: [2025],
    title: "關於我們回（不了）家這件事",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/unable-to-go-home/output-91_oD6Kjh7gD.JPG", w: 5472, h: 3648 },
    scheduleTitle: "活動歷程",
    schedule: `基隆場｜基隆表演藝術中心島嶼實驗劇場
2025/06/14 (六) 19:30
2025/06/15 (日) 14:30

臺北場｜牯嶺街小劇場
2025/09/27 (六) 14:30、19:30
2025/09/28 (日) 14:30`,
    about: `慾望劇團正在上演一齣關於無家者的戲碼，劇中老兵孫明16歲時半路被抓去打仗，21歲隨政府撤軍來台灣，本想著三五年便能反攻大陸，眼看回家無望，才開始在臺灣組建成家。從育幼院收養了金龍,又撿來被遺棄的美琴，招來遠到無法追溯的山東遠親德發，以及照顧自己的外籍看護阿丹。
然而，自從政府宣布開放大陸探親之後，這個家發生了巨大的變化，從此分道揚鑣、各自流浪。
這個故事就從孫明離世後，四名無血緣關係的兒女終於重新聚集在家中開始演起。而劇團的命運也如同劇中的劇情般，荒唐展開……

製 作 人｜黃品文
導 演｜周翊誠
助理導演｜李丹尼
2022年首演編創｜黃品文與集體創作（林安、呂岱樺、李岳翰、蔡育承）
2025年改編｜黃品文
演 員｜林安、許騎凱、黃品文、賴震澤 (依姓氏筆畫排序)
助演演員｜葉智凱
物件表演指導｜李書樵
舞台設計｜楊尹寧
燈光設計｜葉禹廷
音樂設計｜張丞雅
髮型設計｜譁格形象設計
舞台監督｜楊尹寧
平面設計｜林育全
行銷顧問｜王姿蓉
執行製作｜張志榮
平面攝影｜梁 譯、Fifi
影像紀錄｜白日夢島工作室`,
    videos: ["https://www.youtube.com/watch?v=15WXB6BT09c"],
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/unable-to-go-home/output-91_oD6Kjh7gD.JPG", w: 5472, h: 3648 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/unable-to-go-home/output-93%20(1)_L6Y_vX6xB.JPG", w: 5472, h: 3648 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/unable-to-go-home/output-121_Hi2SIwPuN.jpeg", w: 5472, h: 3648 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/unable-to-go-home/557565208_1309310057874694_2837142140465850695_n_oDJi2kfX6.jpg", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/unable-to-go-home/DSC03841_ZYbIHJa0n.jpg", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/unable-to-go-home/DSC04398_A2CJk3g5mg.jpg", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/unable-to-go-home/DSC04074_CHdZXfbl5.jpg", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/unable-to-go-home/DSC03818_TGn4vw5WU.jpg", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/unable-to-go-home/556812711_1309309794541387_1995878147882168315_n_GqYpe19gl.jpg", w: 2048, h: 1365 },
    ],
    legacy: "originalProductLocal.html#popup13",
  },
  {
    slug: "taiwanese-drama",
    category: "original",
    tags: ["兒童劇", "台語作品", "讀劇演出"],
    years: [2023],
    title: "台語兒童劇讀劇演出",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/Taiwanese_drama/%E5%8F%B0%E8%AA%9E%E8%AE%80%E5%8A%87-3_vZrdyu6SV.jpg?updatedAt=1707490113920", w: 4024, h: 3018 },
    scheduleTitle: "活動歷程",
    schedule: `2023年
基隆表演藝術中心島嶼實驗劇場
12/16 (六) 14:30/19:00`,
    about: `為了讓基隆的孩子從小就能親近台語，慾望劇團以「基隆嶼」及「白米甕砲台」的神話傳說延伸，創作出《龍珠島的守護神獸》及《神奇的白米》兩齣充滿奇幻與冒險的台語兒童劇，並且以讀劇的形式詮釋兩部作品。

《神奇的白米》
編劇｜邱融
導演｜許騎凱
演員｜徐祖逸、呂岱樺、吳亦展、蔡育承、張家齊
簡介｜
神祕的邪惡力量從天而降，造成了許多天災人禍，這股力量停留在基隆太白莊，要與之抗衡，就必須要找到百年前曾庇佑太白莊的白米甕神仙之轉世，各路人馬齊心合作，究竟能不能順利找到白米甕神仙，破除邪惡黑暗能量的威脅呢？

《龍珠島的守護神獸》
編劇｜楊紘堉
導演｜黃品文
演員｜黃鈺賢、呂岱樺、吳亦展、蔡育承、張家齊
簡介｜
傳說台灣是一條神龍，基隆是龍頭，基隆嶼則是神龍吐出的一顆龍珠。從不同角度觀察基隆嶼，會發現其形狀似飛龍、長毛象、犀牛、鯨魚，宛如是島上的四大守護神獸。但這個傳說已漸漸被世人遺忘，多數人已不記得神龍與守護神獸的故事，被遺忘的神獸也陷入沉睡，憂心的神龍找到大明，盼他能繼續傳唱台語歌謠---「龍珠謠」，讓大家永遠記得龍珠島上的故事。對台語一竅不通的大明真的有辦法完成這個任務嗎？

製 作 人 ｜黃品文
宣 傳｜林佳慧
技術統籌｜葉禹廷
台語指導｜許騎凱
字幕音效執行｜吳書涵
前台人員｜裴誼宸、林千苓
技術人員｜魏廷羽、李品慢`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/Taiwanese_drama/%E5%8F%B0%E8%AA%9E%E8%AE%80%E5%8A%87-1_387GOv2Ll.jpg?updatedAt=1707490111297", w: 3138, h: 2353 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/Taiwanese_drama/%E5%8F%B0%E8%AA%9E%E8%AE%80%E5%8A%87-2_2nzbXjSmu.jpg?updatedAt=1707490112955", w: 3264, h: 2448 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/Taiwanese_drama/%E5%8F%B0%E8%AA%9E%E8%AE%80%E5%8A%87-3_vZrdyu6SV.jpg?updatedAt=1707490113920", w: 4024, h: 3018 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/Taiwanese_drama/%E5%8F%B0%E8%AA%9E%E8%AE%80%E5%8A%87-4_9QIVoSGfF.jpg?updatedAt=1707490119462", w: 6733, h: 5050 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/Taiwanese_drama/%E5%8F%B0%E8%AA%9E%E8%AE%80%E5%8A%87-5_hm7Tv16AH.jpg?updatedAt=1707490120689", w: 9135, h: 6851 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/Taiwanese_drama/%E5%8F%B0%E8%AA%9E%E8%AE%80%E5%8A%87-6_yxB_ZGwvM.jpg?updatedAt=1707490120805", w: 8000, h: 6000 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/Taiwanese_drama/%E5%8F%B0%E8%AA%9E%E8%AE%80%E5%8A%87-7_cgGal0Bef.jpg?updatedAt=1707490113671", w: 4096, h: 3072 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/Taiwanese_drama/%E5%8F%B0%E8%AA%9E%E8%AE%80%E5%8A%87-8_P9Vg1neYj.jpg?updatedAt=1707490113524", w: 3675, h: 2756 },
    ],
    legacy: "originalProductParent.html#popup6",
  },
  {
    slug: "ocean-guardian",
    category: "original",
    tags: ["兒童劇", "舞台劇"],
    years: [2018, 2022, 2023],
    kicker: "兒童互動劇",
    title: "《海底的守護神》",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/year-cover/10_Q3avv43hWhfD.jpg", w: 2048, h: 1365 },
    scheduleTitle: "演出歷程",
    schedule: `2018年 基隆文化中心島嶼實驗劇場
05/08（二）10:00/14:00
05/09（三）10:00

2018年 新竹縣政府文化局演藝廳
05/17（四）10:00/14:00

2022年 海科館階梯舞台
11/05 (六) 14:00-15:00
11/13 (日) 14:00-15:00

2023年
4/02 (日) 海洋廣場 (童話藝術節)
6/13 (四) 基隆特教學校`,
    about: `You Want旅行團的導遊要帶小朋友前往現在最熱門的旅遊景點「海底世界」，但海底的樣子卻跟導遊說的不太一樣！多了許多垃圾變得好髒亂，連海底生物都因為吃了海洋垃圾而生病受傷，於是導遊決定前去詢問「海底守護神」到底發生了什麼事情。這時來了兩個背著垃圾的寄居蟹，原來他們是「海底雙惡霸」，為了成為海底巨星而做了許多惡作劇，但他們也同為海底垃圾所苦。
當他們聚集在一起並找到了海底守護神，一問之下才知道真正汙染海底世界的兇手就是人類，因為人類不愛惜海洋才會讓海底世界髒兮兮，導遊知道後非常懊悔，於是下定決心要從自己開始做起海洋環保！在大家的幫忙下打掃海洋環境後，海底雙惡霸終於有了美麗的殼，海底生物們又變回原本可愛的樣子了，大家又能再一次開心的唱歌跳舞了，原來只要你有心，人人都可以是海底的守護神！

製作人｜黃品文
編劇｜黃鈺賢
導演｜黃品文
演員｜柯俊丞、黃國祐、朱澤滔、陳妍伶、李岳翰
音控｜游喻仁
歌詞｜黃鈺賢、黃品文
編曲｜張丞雅
平面設計｜江依文
佈景製作｜曲線藝術`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/water-guard-god/______1_4WSj8ScuasuR.jpg", w: 1440, h: 1767 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/water-guard-god/______2_24-ujmxWfSuJ.jpg", w: 960, h: 958 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/water-guard-god/______3_ZdVsrAG3y5Xk.jpg", w: 960, h: 720 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/water-guard-god/______5_fM57ZfpolwB.jpg", w: 960, h: 720 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/water-guard-god/______9_mjkPdzP8Q.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675332735912", w: 2048, h: 1045 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/water-guard-god/______10_BjUcnHA8Q.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675332735740", w: 2048, h: 1210 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/water-guard-god/______11_N-qjqNUt_.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675332735826", w: 2048, h: 1385 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/water-guard-god/______12_EkXsan6Ey.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675332735592", w: 2048, h: 935 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/water-guard-god/______13_83j-QGcVs.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675332736209", w: 2048, h: 1159 },
    ],
    legacy: "originalProductParent.html#popup4",
  },
  {
    slug: "little-gray-man",
    category: "original",
    tags: ["舞台劇", "兒童劇"],
    years: [2023],
    title: "年度製作《小灰俠》親子劇",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/Little_Gray_Man/%E5%B0%8F%E7%81%B0%E4%BF%A0-4_7KxytgaF3w.jpg?updatedAt=1707487059743", w: 2048, h: 1365 },
    scheduleTitle: "活動歷程",
    schedule: `2023年 基隆表演藝術中心演藝廳
09/22 (五) 14:00 兒童教育劇場
09/23 (六) 10:00 兒童教育劇場
09/23 (六) 14:00 兒童教育劇場
09/24 (日) 14:30 售票演出`,
    about: `寫給基隆囝仔的舞台劇，帶您展開一場中元奇幻之旅。
「鷄籠中元祭，是基隆人的浪漫。」
一段充滿基隆元素的奇幻故事，以兒童視角認識消失的黑金/煤礦文化、基隆第一慶典「鷄籠中元祭」、神奇的在地傳說⋯⋯等主題，並以「好兄弟/鬼」的視角，看待中元祭科儀意義，同時乘載對逝者的思念情感。
主角「飛飛」的阿嬤在暖暖礦坑工作，因而認識了一群黑金礦工叔叔，中元普度時的供品也會互相分送、情感緊密。而遙遠的山上有個蝙蝠王國，蝙蝠大王因屁屁痛，聽信偏方要打造黃金馬桶，聽說大武崙山上有日本人留下的黃金五千斤，因此欺騙礦工們前去挖黃金。在蝙蝠王國的荼毒之下，飛飛的阿嬤因嚴重肺塵病而逝世，被丟到荒野山林中，飛飛得知後與蝙蝠對抗，不敵而戰敗受傷。此時過去受阿嬤照顧過的「好兄弟」給予飛飛超能力幫助，讓飛飛能夠騰空而起，穿梭在各處幫助窮苦人家，最終打敗惡勢力蝙蝠王國。
四處找不到阿嬤的飛飛，聽廟公阿伯指點，穿梭在中元祭的科儀中尋找阿嬤的身影。「阿嬤回來了嗎？」「阿嬤有記得回來吃普度嗎？」

製 作 人 ｜黃品文
編劇/導演｜黃品文
演出人員 ｜簡珮璿、李玉嵐、廖邱堃、賴震澤、許騎凱、李翰儒、徐祖逸、游博凱、鄭孟庭、張家齊、林昱慈、高儀庭

平面設計｜葉雨涵
音樂設計/編曲｜張丞雅
舞台設計｜趙鈺涵
燈光設計｜葉禹廷
影像設計｜劉千鈺
服裝設計｜盧詩澐
舞台監督｜楊尹寧
舞蹈編排｜陳巧蓁
武打編排｜馬光弘
舞台技術指導｜李柏涵

執行製作｜蔡得豪
宣傳｜林佳慧
導演助理｜潘詩喬
排練助理｜魏兆彣`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/Little_Gray_Man/%E5%B0%8F%E7%81%B0%E4%BF%A0-1_Lxxy_2BCrX.jpg?updatedAt=1707487059534", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/Little_Gray_Man/%E5%B0%8F%E7%81%B0%E4%BF%A0-2_6BNASc7QV.jpg?updatedAt=1707487059378", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/Little_Gray_Man/%E5%B0%8F%E7%81%B0%E4%BF%A0-3_hWCb5ALE9.jpg?updatedAt=1707487059459", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/Little_Gray_Man/%E5%B0%8F%E7%81%B0%E4%BF%A0-3_hWCb5ALE9.jpg?updatedAt=1707487059459", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/Little_Gray_Man/%E5%B0%8F%E7%81%B0%E4%BF%A0-5_-TFL_y6ot.jpg?updatedAt=1707487056390", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/Little_Gray_Man/%E5%B0%8F%E7%81%B0%E4%BF%A0-6_lacf2nJq6.jpg?updatedAt=1707487058407", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/Little_Gray_Man/%E5%B0%8F%E7%81%B0%E4%BF%A0-7_PpESZ-oPs.jpg?updatedAt=1707487056382", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/Little_Gray_Man/%E5%B0%8F%E7%81%B0%E4%BF%A0-8_U7NbZpzuR0.jpg?updatedAt=1707487059545", w: 2048, h: 1365 },
    ],
    legacy: "originalProductLocal.html#popup12",
  },
  {
    slug: "wandering-and-trapped",
    category: "original",
    tags: ["讀劇演出"],
    years: [2022],
    title: "【流浪與受困】青年共創讀劇會",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/_wandering_and_trapped/_wandering_and_trapped_5_Bn3njcD8kd.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675405879803", w: 2048, h: 1534 },
    scheduleTitle: "演出歷程",
    schedule: `2022年 基隆舊漁會正濱大樓
8/27（六）14:30《留岸-關於守候》
8/27（六）19:30《無以為家 無處可流浪》`,
    about: `由劇團兩位主創者帶領青年們一同創作劇本，半年的創作期，歷經田野調查、故事爬梳整理、劇本共同創作，最後完成了兩個關於「流浪與受困」的故事，並進行讀劇演出。

《留岸--關於守候》
主 創 者｜葉禹廷
共創及演員｜吳盈蓁、林千苓、方薏菁、魏廷羽
簡 介｜
講述1945年返日灣生近藤遺留在台灣的家眷秀鳳，十年來被迫過著寄人籬下的日子，所幸有戲班的好姊妹春霞十年來無怨無悔的照顧，秀鳳才得已在戲班裡繼續演出維生度日，某日秀鳳竟等到了近藤的來信⋯⋯本劇結合歌仔戲曲，梳理近藤、秀鳳、春霞三人關係，誰才是真正「被留下」的那個人呢？

《無以為家，無處可流浪。》
主 創 者｜黃品文
共創及演員｜林安、呂岱樺、李岳翰、蔡育承
簡 介｜
一封老兵遺囑開啟一個家庭的無家故事，關於家中四個孩子年少離家，而後仍在這座城市中飄蕩流浪，無論是人生處境亦或是工作選擇，皆與父親飄搖的人生有某種程度的不謀而合。然而這樣的流浪者身份，似乎不只在劇中，真正的無家者似乎另有其人⋯⋯

計畫製作人｜黃品文
宣 傳｜林佳慧
主視覺設計｜王睿豪
前 台｜林佳慧、裴誼宸、潘禹豪`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/_wandering_and_trapped/_wandering_and_trapped_1_54XiMEDc0.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675405879720", w: 2048, h: 1101 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/_wandering_and_trapped/_wandering_and_trapped_2_37u6msrWhL.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675405879812", w: 2048, h: 1143 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/_wandering_and_trapped/_wandering_and_trapped_3_IfTdBK2xt.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675405879878", w: 2048, h: 1747 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/_wandering_and_trapped/_wandering_and_trapped_4_femf8buEX.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675405879630", w: 2048, h: 1337 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/_wandering_and_trapped/_wandering_and_trapped_5_Bn3njcD8kd.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675405879803", w: 2048, h: 1534 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/_wandering_and_trapped/_wandering_and_trapped_6_KILKvV-sf-.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675405879711", w: 2048, h: 1593 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/_wandering_and_trapped/_wandering_and_trapped_7_U6srjD-fJ.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675405879813", w: 2048, h: 1691 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/_wandering_and_trapped/_wandering_and_trapped_8_cAmeT4lH7.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675405879645", w: 1598, h: 2048 },
    ],
    legacy: "originalProductLocal.html#popup11",
  },
  {
    slug: "little-aunt",
    category: "original",
    tags: ["舞台劇", "台語作品"],
    years: [2022],
    kicker: "年度製作",
    title: "《細姨的颱風夜》",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/_little_aunt/cut_off_watermark_LittleAunt_10_7ucmlsZv3L.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675398545643", w: 1673, h: 1139 },
    scheduleTitle: "演出歷程",
    schedule: `2022年 基隆牛仔街老宅
6/17（五）19:00
6/18（六）19:00
6/19（日）19:00
6/24（五）19:00
6/25（六）19:00
6/26（日）19:00`,
    about: `在風雨交加的颱風夜，葉文闖進了一處廢棄老宅避雨，竟遇見從五十年前等待到現在的細姨鬼魂－玉蘭，境遇相似的兩人不禁對彼此傾訴心聲，和風雨一起越演越烈的情緒，如同兩人身份一樣，無處安放。
本劇結合歌仔戲、物件、光影來訴說兩位被稱為「細姨」的女性故事。發想源自基隆傳說中的一條「細姨巷」，以及著名鬼屋意象，在古代戲文、民國初期、現今，三個時序中不斷跳躍尋找答案。

製作人｜黃品文
執行製作｜謝芷盈
宣傳｜林佳慧
平面設計｜葉雨涵
編劇導演｜黃品文
歌仔戲指導｜許麗坤
舞監暨燈光設計｜葉禹廷
音樂設計｜張丞雅
舞台暨物件設計｜楊尹寧
舞蹈編排｜陳巧蓁
造型設計｜黃羿瑄
排練助理｜吳盈蓁
舞監助理｜魏廷羽
演員｜沈柏岑、許庭禎
影像紀錄｜白日夢島、梁譯`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/_little_aunt/cut_off_watermark_LittleAunt_1_AbEj2bDzc.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675398541446", w: 1654, h: 1019 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/_little_aunt/cut_off_watermark_LittleAunt_2_VVjSyi3FX.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675398541215", w: 1703, h: 1132 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/_little_aunt/cut_off_watermark_LittleAunt_3_xGyYyShp3.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675398541222", w: 1546, h: 1105 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/_little_aunt/cut_off_watermark_LittleAunt_4_dohFETD1Dy.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675398541415", w: 1186, h: 1769 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/_little_aunt/cut_off_watermark_LittleAunt_5_I80el_1oPI.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675398541427", w: 1751, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/_little_aunt/cut_off_watermark_LittleAunt_6_mkj_aoY7K.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675398540747", w: 1617, h: 1123 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/_little_aunt/cut_off_watermark_LittleAunt_7_1izSw32gEx.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675398541385", w: 1768, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/_little_aunt/cut_off_watermark_LittleAunt_8_2G5OrkuLA.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675398545766", w: 1708, h: 1216 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/_little_aunt/cut_off_watermark_LittleAunt_9_wuRoLFSyK.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675398541378", w: 1721, h: 1168 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/_little_aunt/cut_off_watermark_LittleAunt_10_7ucmlsZv3L.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675398545643", w: 1673, h: 1139 },
    ],
    legacy: "originalProductLocal.html#popup9",
  },
  {
    slug: "forest-elementary",
    category: "original",
    tags: ["兒童劇", "舞台劇"],
    years: [2019, 2021],
    kicker: "兒童互動劇",
    title: "《森林國小不一樣》",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/year-cover/05_c01pKsB9PdvG.jpg", w: 6000, h: 3376 },
    scheduleTitle: "演出歷程",
    schedule: `2019年 基隆文化中心島嶼實驗劇場
05/23（四）10:00/14:00

2019年 新竹縣政府文化局演藝廳
05/30（四）10:00
05/31（五）10:00

2021年
04/26（一）13:00-14:00 碇內國小
05/05（三）10:30-11:30 五堵國小
11/07（日）14:00-15:00 國立海科館
11/14（日）14:00-15:00 國立海科館`,
    about: `森林國小轉來了一位新同學－白鼻心「白白」，好奇的他對於同學們的不一樣感到很疑惑，同學獼猴「小博士」聰明無所不知；還有野豬「豪哥」細心善良充滿少女心；上體育課的時候，發現兔子「跳跳」跑步跑很快是個運動能手，不像一般女生文靜。
這些不一樣，讓白白感到非常困惑與錯亂，因此同學們告訴白白，每個人長得不一樣、個性也不一樣，喜歡吃的玩的自然就不一樣，沒有誰應該是怎麼樣，就像每個宇宙都是不同星球組成的，有專屬於那個星球的光和熱，就因為每個人都是「不一樣」的，因此每個人都是「獨特」的個體唷！
白白理解，並與大家成為好朋友後，一起到森林冒險。聽說森林深處有隻可怕的「熊怪」！而好巧不巧大家在森林中迷了路，不幸遇上了熊怪，卻發現熊怪跟大家想像的完全不一樣！究竟白白與他的朋友們會遇上什麼樣的事情呢！？

製作人｜黃品文
編劇｜楊紘堉、黃品文
導演｜黃品文
演員｜李岳翰/盧柏昌、鄭孟庭、葉智凱、林承翰/許騎凱、周家嘉
歌詞｜黃品文
編曲｜張丞雅
燈光設計｜葉禹廷/嚴子澄
行政總監/舞台製作｜游喻仁
執行製作/排練助理｜林銀霈/林顥原
技術執行｜楊尹寧
平面設計｜江依文`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/forest-elementary/_______1_Nae4J1bSi8rX.jpg", w: 1251, h: 917 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/forest-elementary/_______2_0fqUowhjxjoA.jpg", w: 1246, h: 910 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/forest-elementary/_______3_2wz182CjFj5z.jpg", w: 1287, h: 1242 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/forest-elementary/_______4_beJ2OkpWKlyK.jpg", w: 1291, h: 1249 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/forest-elementary/_______5_TsCKBRJccqw8.jpg", w: 1291, h: 1249 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/forest-elementary/_______6_o7qts8yXkZ6n.jpg", w: 1287, h: 1243 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/forest-elementary/_______7_KpWrqp75zo62.jpg", w: 1287, h: 1242 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/forest-elementary/%E6%A3%AE%E6%9E%97%E5%9C%8B%E5%B0%8F%E4%B8%8D%E4%B8%80%E6%A8%A38_4nbPY7eZJxu.jpg", w: 1191, h: 792 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/forest-elementary/%E6%A3%AE%E6%9E%97%E5%9C%8B%E5%B0%8F%E4%B8%8D%E4%B8%80%E6%A8%A39_CW2zv2sRu.jpg", w: 1257, h: 835 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/forest-elementary/%E6%A3%AE%E6%9E%97%E5%9C%8B%E5%B0%8F%E4%B8%8D%E4%B8%80%E6%A8%A310_xEt9bE85a.jpg", w: 1257, h: 835 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/forest-elementary/%E6%A3%AE%E6%9E%97%E5%9C%8B%E5%B0%8F%E4%B8%8D%E4%B8%80%E6%A8%A311_Yd1O58AF9it.jpg", w: 1251, h: 594 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/forest-elementary/%E6%A3%AE%E6%9E%97%E5%9C%8B%E5%B0%8F%E4%B8%8D%E4%B8%80%E6%A8%A312_HkqlsrOKL.jpg", w: 1443, h: 1081 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/forest-elementary/%E6%A3%AE%E6%9E%97%E5%9C%8B%E5%B0%8F%E4%B8%8D%E4%B8%80%E6%A8%A313_Cn0hENPOuL_.jpg", w: 1478, h: 1108 },
    ],
    legacy: "originalProductParent.html#popup1",
  },
  {
    slug: "family",
    category: "original",
    tags: ["舞台劇"],
    years: [2013, 2015, 2021],
    kicker: "原創家庭喜劇",
    title: "《Family》",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/family/2021new/263768240_4567574776683438_7145022478382443165_n_g3LLCcum1.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644031323363", w: 1213, h: 901 },
    scheduleTitle: "演出歷程",
    schedule: `2013年 基隆文化中心島嶼實驗劇場
03/02（六）19:30
03/03（日）19:30

2015年 基隆文化中心島嶼實驗劇場
04/18（六）19:30
04/19（日）14:30

2021年 基隆市孝忠里民活動中心
12/04（六）10:00`,
    about: `《Family》是一齣平凡的家庭喜劇
早出晚歸應酬多的上班族爸爸、
家事做不停的家庭主婦媽媽、
整天對著手機用app聊天的姊姊、
活在電玩世界對其他事物漠不關心的弟弟，
而終於在一次事件中，媽媽爆發了！
大家各自訴說出理想家庭的樣子，
透過一次轟轟烈烈的溝通方式讓彼此更加了解，
也更能互相包容、尊重。`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/family/Family1_0UYZx5x4rLr9.jpg", w: 960, h: 641 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/family/Family2_ThVlBPwhrrNY.jpg", w: 960, h: 641 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/family/Family3_LoOlOGeIkCX.jpg", w: 960, h: 641 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/family/Family4_EOupwL8y02zI.jpg", w: 960, h: 641 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/family/Family5_6CQtrTGEjqbL.jpg", w: 960, h: 641 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/family/Family6_PYcAnPPVJ0Zl.jpg", w: 960, h: 641 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/family/Family7_0qiKCslRW1A6.jpg", w: 960, h: 641 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/family/Family8_uofSCaOMo95r.jpg", w: 960, h: 641 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/family/Family9_nOXmQ_Wtcq0y.jpg", w: 960, h: 641 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/family/2021new/263604295_4567575526683363_558448767081747127_n_nHVMFlbj_X.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644031327170", w: 2048, h: 1275 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/family/2021new/263970869_4567574150016834_3670674611159780343_n_DItb-Uc2r.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644031327164", w: 1445, h: 810 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/family/2021new/264337114_4567575163350066_6606743574454790924_n_GXi7p8MRUKJ.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644031327352", w: 2048, h: 1692 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/family/2021new/263810489_4567574373350145_3383970530419874339_n_yTBkmYJgDhj.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644031326245", w: 2048, h: 1062 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/family/2021new/263969209_4567574496683466_8139574712815843659_n_NHv8OAh2g.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644031324115", w: 1334, h: 883 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/family/2021new/263686947_4567574880016761_7532906362298334649_n_exw51e-Uj.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644031323348", w: 1223, h: 840 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/family/2021new/263768240_4567574776683438_7145022478382443165_n_g3LLCcum1.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644031323363", w: 1213, h: 901 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/family/2021new/260384275_4567573936683522_3718017698285058746_n_S8_TvqRSg.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644031321488", w: 905, h: 699 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/family/2021new/263628648_4567574650016784_1406912711274251334_n_BiTYOLiN8_Z.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644031320350", w: 1032, h: 868 },
    ],
    legacy: "originalProductYouth.html#popup3",
  },
  {
    slug: "railway-red-flower",
    category: "original",
    tags: ["舞台劇", "台語作品"],
    years: [2019],
    kicker: "年度製作",
    title: "基隆故事系列《鐵路邊的紅花》",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/year-cover/03_RC-fqqSShNkN.jpg", w: 4642, h: 3095 },
    scheduleTitle: "演出歷程",
    schedule: `2019年 基隆文化中心演藝廳
10/26（六）19:30
10/27（日）14:30

2019年 員林演藝廳表演廳
12/06（六）19:30`,
    about: `1987年正值校園民歌興盛時期，弘華正是台上演唱歌手，在校園中青春追女孩，但這樣的歌手夢卻遭父母反對，弘華憤而離家到基隆港，卻在下大雨的基隆港邊穿越時空。當他醒來後竟發現自己身處1965年的基隆，且身邊竟都是外國人，原來是好萊塢來基隆拍攝《聖保羅砲艇》現場，更令他驚愕的是，他竟然變成了一位生活在茶室中的女人小梅！究竟弘華能不能順利回到1987年？而這趟穿越之旅又會在他心中留下什麼呢？

基隆在地慾望劇團全新作品
繼《雨信委託行》後，再創第二齣基隆故事！
重現基隆「茶店仔（茶室）」文化！
用80年代的校園民歌，
穿越到60年代繁榮的基隆鐵路邊茶室。
好笑加倍，感動依舊。
基隆的回憶、台灣的故事，絕不能錯過！！！

導演｜黃品文
製作人｜游喻仁
編劇｜蕭譯瑋
表演指導｜賴震澤
動作指導｜林筱圓
導演助理｜吳信翰
排練助理｜李沛湘
演員｜劉曜瑄、蔡婷薇、蔡佩螢、林哲弘、黃秋容、陳佩欣、林詠萱、許騎凱、韓佩樺、鄭孟庭、潘芷盈、游博凱、郭宸瑋、莊政衡、李岳翰

舞台監督｜葉禹廷
燈光設計｜宋永鴻
舞台設計｜鍾家豪
服裝設計｜黃金鈴
造型設計｜黃羿瑄
音樂設計｜陳俊昇
平面設計｜葉雨涵
影像製作｜白日夢島工作室
服裝管理｜徐采筠
宣傳執行｜陳芝穎
前台經理｜葉巧雯
販賣部長｜周彥邦`,
    videos: ["https://www.youtube.com/watch?v=rBAJcUDQmcE"],
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/red-floor/__1_LtD8DJFL3MQC.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/red-floor/__2_ZPK2pt6tD0z.jpg", w: 1741, h: 1161 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/red-floor/__3_gv7xrDip6Ip2.jpg", w: 960, h: 640 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/red-floor/__4_ndl4mY9t1a6s.jpg", w: 960, h: 640 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/red-floor/__5_ktYvZ8iqeyHN.jpg", w: 960, h: 640 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/red-floor/__6_fbiXVLhDAaYh.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/red-floor/__7_Z_Gg1n6sc1pA.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/red-floor/__8_x5OJnggNVrh5.jpg", w: 2048, h: 1152 },
    ],
    legacy: "originalProductLocal.html#popup3",
  },
  {
    slug: "new-life",
    category: "original",
    tags: ["舞台劇"],
    years: [2019],
    kicker: "慾望劇團與青少年合演",
    title: "《新生命》",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/year-cover/04_ut3n0mE7blGn.jpg", w: 1706, h: 960 },
    scheduleTitle: "演出歷程",
    schedule: `2019年 基隆文化中心島嶼實驗劇場
07/05（五）19:30
07/06（六）14:30/19:30
07/07（日）14:30

2019年 青少年教育劇場
09/18（三）10:00/1400
09/19（四）10:00`,
    about: `一個看似與外界沒有聯繫的收容機構，在這收容的人都有一個共同的目標，就是被選中然後離開這裡，前往『新生命』。
機構裡住著三位年輕人；小B跟阿源是機構裡的老鳥，已經來了好幾年了，卻一直沒有被選中，兩個人也培養出了濃厚的兄弟情誼，婉真才來兩個月，一直是處於自我封閉的狀態。
這一天，機構來了一位新成員。慧琳是一位個性非常活潑開朗的女孩，來到這以後也馬上吸引了兩個男孩的注意，卻也意外引發了四個人的紛爭，而在爭論中也漸漸透露出四個人背後的真相……。

編導｜葉禹廷
演員｜李岳翰、吳信翰、黃毓婷、李沛湘、林廷宇、葉巧雯

製作人｜游喻仁
舞監｜黃鈺賢
燈光設計｜葉禹廷
舞台設計｜吳玟慧
音樂設計｜葉智凱
服裝設計｜葉巧雯
道具組｜陳彥竹、林俊龍
前台｜盧怡庭`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/new-life/___1_n6VXTJYVI6if.jpg", w: 1706, h: 960 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/new-life/___2_60CqSaYAh-gc.jpg", w: 1706, h: 960 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/new-life/___3_430Duzt2uAo.jpg", w: 1706, h: 960 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/new-life/___4_OBolEH_US_im.jpg", w: 1706, h: 960 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/new-life/___5_2b6ZTGQjBFFU.jpg", w: 1706, h: 960 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/new-life/___6_oq5Wq2CCtikw.jpg", w: 960, h: 540 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/new-life/___7_fRHNKSg0Z_dR.jpg", w: 1835, h: 1224 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/new-life/___8_xMV8JdHft4SG.jpg", w: 1963, h: 1309 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/new-life/___9_rN6tDhg-6W8B.jpg", w: 2048, h: 1365 },
    ],
    legacy: "originalProductYouth.html#popup1",
  },
  {
    slug: "not-exist",
    category: "original",
    tags: ["舞台劇"],
    years: [2018],
    kicker: "慾望劇團與青劇節校友",
    title: "《不存在俱樂部》",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/year-cover/07_Qjd0XUD7bZhI.jpg", w: 1086, h: 724 },
    scheduleTitle: "演出歷程",
    schedule: `2018年 基隆文化中心島嶼實驗劇場
07/05（五）19:30
07/06（六）14:30/19:30
07/07（日）14:30

2018年 青少年教育劇場
09/12（三）10:00
09/13（四）10:00/1400`,
    about: `基隆，一個被看輕/淡化的城市裡，
聚集了五個在各自生活中缺席的人，
女高中生只存在於家裡和補習班，
主婦消失在家人以外的世界裡，
男人一直都無法立足於任何人的眼中，
老人漸漸從自己僅剩的回憶中退出，
俊彥身於社會角落中卻假裝自己不存在。
這五個人決定要去做一件，不存在的事。

本次作品發想自基隆過去的報導－
『基隆的自殺率第一』、『基隆是最不快樂的城市』等等
一個被看作是不存在的城市，五個像是不存在於社會中的人，
要做一件讓自己不存在的事。
「是沉重的，也是搞笑的。」
「是城市、是處境、是內心、也是一種反控。」

編導｜黃品文
演員｜李岳翰/蔡承翰、林群庸/柯俊丞、葉巧雯、陳彥竹、陳欣儀
舞監｜游喻仁
燈光設計｜葉禹廷
音效設計/執行｜葉智凱
舞台道具｜趙欣芠、林俊龍、周彥邦
服裝/導助｜陳鼎文
燈光執行｜楊尹寧`,
    videos: ["https://www.facebook.com/KLTDF/videos/2029476203972119/"],
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/not-exist/___1_wOPjV3nUSJb.jpg", w: 960, h: 640 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/not-exist/___2_wG9a4UxDrLo3.jpg", w: 960, h: 638 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/not-exist/___3_lyu1NRwo6o_c.jpg", w: 960, h: 638 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/not-exist/___4_W2ulQ4fW4DLc.jpg", w: 960, h: 638 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/not-exist/___5_kfad223uqTiZ.jpg", w: 960, h: 638 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/not-exist/___6_JJRx6Q2g4rWc.jpg", w: 960, h: 638 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/not-exist/___7_k15mVZjySl-6.jpg", w: 960, h: 638 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/not-exist/___8_EVmJrJcZYvCQ.jpg", w: 960, h: 638 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/youth/not-exist/___9_RSVJZcTEeSj7.jpg", w: 960, h: 640 },
    ],
    legacy: "originalProductYouth.html#popup2",
  },
];
