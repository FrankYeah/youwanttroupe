// 劇團品牌。2026-12-16 照劇團的 Excel 改成新分類（四大業務分類＋標籤），從舊站轉出的 8 個檔重組成 4 個。
// 之後新增、修改作品直接改這個檔案；分類、標籤的定義在 content/categories.ts。

import type { Work } from "@/lib/types";

// 陣列順序就是列表頁的排列順序：越新越前面
export const works: Work[] = [
  {
    slug: "qidu-town",
    category: "brand",
    tags: ["舞台劇", "社區劇場", "青銀共融"],
    years: [2026],
    title: "社區劇場《七堵小鎮》",
    cover: { src: "/photos/qidu-town/01.webp", w: 1600, h: 1130 },
    scheduleTitle: "演出歷程",
    schedule: `基隆表演藝術中心島嶼實驗劇場
10/17 (六) 19:00
10/18 (日) 14:30`,
    about: `慾望劇團社區劇場邁入第五齣作品，今年走進基隆七堵區，透過戲劇體驗、田野調查、走讀踏查及排練，攜手七位社區演員與三位劇場演員，將在地居民的生活經驗與地方記憶搬上舞台。

《七堵小鎮》跳脫以往小鎮系列的敘事方式，以荒謬喜劇探討地方發展與土地情感。當主張炸山造鎮的發展派，遇上誓死守護家鄉的菜市場婆婆媽媽們，一場激烈爭執竟讓七堵在濃霧中離奇消失！從鐵道文化、山林產業到市場日常，劇中交織著熟悉的在地風景與天馬行空的想像，在歡笑與諷刺之間，重新思考家鄉的價值，以及那些直到失去才意識到珍貴的事物。

■製作名單

製作人｜黃品文
編劇｜黃品文
導演｜許騎凱
社區演員｜周美惠、張翠菁、郭于綺、曾神惠、游龍玉、楊碧玲、廖婉茹
劇場演員｜游博凱、游邦弘、劉紹群
舞監暨燈光設計｜葉禹廷
舞台設計｜楊尹寧
平面設計｜江柏萱
排練助理暨音效執行｜林顥原
宣傳票務｜林佳慧
技術人員｜王詠騰、林江璟
平面攝影｜十一
動態錄影｜白日夢島主`,
    photos: [
      { src: "/photos/qidu-town/01.webp", w: 1600, h: 1130 },
      { src: "/photos/qidu-town/02.webp", w: 1600, h: 1067 },
      { src: "/photos/qidu-town/03.webp", w: 1600, h: 1033 },
      { src: "/photos/qidu-town/04.webp", w: 1600, h: 1067 },
      { src: "/photos/qidu-town/05.webp", w: 1600, h: 1067 },
      { src: "/photos/qidu-town/06.webp", w: 1600, h: 1067 },
      { src: "/photos/qidu-town/07.webp", w: 1600, h: 1067 },
      { src: "/photos/qidu-town/08.webp", w: 1600, h: 1067 },
      { src: "/photos/qidu-town/09.webp", w: 1600, h: 1210 },
    ],
    // 2026-12-16 劇團 Excel「2026 作品新增與修改」新增
  },
  {
    slug: "n-of-me",
    category: "brand",
    tags: ["戲劇教育", "舞台劇", "青少年劇場"],
    years: [2026],
    kicker: "2026 青少年劇場",
    title: "〈N個我〉",
    cover: { src: "/photos/n-of-me/01.webp", w: 1600, h: 1067 },
    scheduleTitle: "活動歷程",
    schedule: `2026 基隆表演藝術中心 島嶼實驗劇場
08/01 (六) 19:00
08/02 (日) 14:30`,
    about: `「青少年劇場」是為年輕世代量身打造的戲劇培訓計畫，帶領學員循序認識劇場，學習聆聽內在並勇敢為自己發聲。2026 年首次挑戰「劇本共創」模式，集結 11 位青少年、歷經 11 堂戲劇課程打磨，最終於基隆呈現 2 場正式演出，在團隊激盪中培育屬於在地的劇場新世代。
演出〈N個我〉走進青少年的異想世界——每個人心裡都住著不同的自己，在學校、在家裡或獨處的房間裡，有時安靜、有時熱烈，甚至有些連自己都感到陌生的面貌。透過舞台創作，我們想告訴每一位年輕靈魂：無論哪一種面貌，這無數個「N個你」，都是最真實的你。

■製作名單

編導｜黃品文
助理導演｜游博凱
演員｜李雅傑、林珮瑩、曹瑜庭、曹瑜晏、符永琛、温唯岑、黃柏修、劉庭暟、賴為楨、賴致嘉、龔姿寧

製作人｜黃品文
執行製作、行銷宣傳｜郭晉銘
社群行銷｜林佳慧
技術統籌｜葉禹廷
燈光執行｜汪義哲、林漢予、葉智凱
主視覺設計｜陳也維

補助單位｜文化部
主辦單位｜慾望劇團
合辦單位｜基隆市文化觀光局`,
    photos: [
      { src: "/photos/n-of-me/01.webp", w: 1600, h: 1067 },
      { src: "/photos/n-of-me/02.webp", w: 1600, h: 1067 },
      { src: "/photos/n-of-me/03.webp", w: 1600, h: 1067 },
      { src: "/photos/n-of-me/04.webp", w: 1600, h: 1067 },
      { src: "/photos/n-of-me/05.webp", w: 1600, h: 1067 },
      { src: "/photos/n-of-me/06.webp", w: 1600, h: 2400 },
      { src: "/photos/n-of-me/07.webp", w: 1600, h: 1067 },
      { src: "/photos/n-of-me/08.webp", w: 1600, h: 1067 },
      { src: "/photos/n-of-me/09.webp", w: 1600, h: 1067 },
      { src: "/photos/n-of-me/10.webp", w: 1600, h: 1219 },
    ],
    // 2026-12-16 劇團 Excel「2026 作品新增與修改」新增
  },
  {
    slug: "zhongzheng-town",
    category: "brand",
    tags: ["舞台劇", "社區劇場"],
    years: [2025],
    title: "社區劇場《中正小鎮》",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Zhongzheng%20Town/PXL_20251016_073822138_y27V16EUJ.jpg", w: 2048, h: 1152 },
    hero: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Zhongzheng%20Town/PXL_20251016_071249865_UP8NnkvVyz.jpg", w: 2048, h: 1152 },
    scheduleTitle: "活動歷程",
    schedule: `基隆表演藝術中心島嶼實驗劇場
10/18(六) 19:00
10/19(日) 14:30`,
    about: `慾望劇團推出第四部社區劇場作品，深入基隆中正區，帶領居民走訪大沙灣與八斗子，挖掘漁村文化與修船產業的記憶。由 4 位專業演員與 6 位在地素人演員共同演繹，將中正區特有的海浪聲、造船廠鐵鎚聲與外籍漁工的勞動身影搬上舞台。劇情聚焦於漁村面臨變遷下的悲歡離合：照顧失智母親而離鄉的女兒、掙扎是否接手家業的造船廠二代，以及意外融入社區的印尼漁工。以戲劇捕捉了基隆最鮮明的海洋印記，在笑淚交織中，編織出一首屬於這片土地的溫柔戀歌。

編導｜黃品文

社區演員｜王美婷、江玉華、曾神惠、張維芝、張翠菁、黃家秋
劇場演員｜石阜、游博凱、盧冠彣、葉智凱

舞監暨燈光設計｜葉禹廷
舞台設計｜黃品文
平面設計｜編號3
執行製作｜裴誼宸
排練助理｜陳亮文
宣傳票務｜林佳慧
技術人員｜林江璟、王詠騰、葉智凱`,
    videos: ["https://www.youtube.com/watch?v=KcjolqaAfB4"],
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Zhongzheng%20Town/PXL_20251016_071249865_UP8NnkvVyz.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Zhongzheng%20Town/PXL_20251016_071931865_dorKu_9UG.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Zhongzheng%20Town/PXL_20251016_065520166_iyu5QJjSyx.jpg", w: 2048, h: 1395 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Zhongzheng%20Town/PXL_20251016_064757374_Jkw4RXfJ-.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Zhongzheng%20Town/PXL_20251016_070151889_JeBtitS24.jpg", w: 2048, h: 1198 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Zhongzheng%20Town/PXL_20251016_073822138_y27V16EUJ.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Zhongzheng%20Town/PXL_20251016_065141712_lb75mU6ko.jpg", w: 2048, h: 1344 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Zhongzheng%20Town/PXL_20251016_064418735_4LboESqbmd.jpg", w: 2048, h: 1527 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Zhongzheng%20Town/PXL_20251016_074036953_AevN7j2gA.jpg", w: 2048, h: 1314 },
    ],
    legacy: "dramaTeachCommunity.html#popup9",
  },
  {
    slug: "rain-man-goes-home",
    category: "brand",
    tags: ["戲劇教育", "青少年劇場", "讀劇演出"],
    years: [2025],
    title: "青少年劇場-讀劇演出",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Rain%20Man%20&%20Goes%20Home/871263_0_6m3kiYfsh.jpg", w: 3288, h: 2268 },
    scheduleTitle: "活動歷程",
    schedule: `基隆表演藝術中心島嶼實驗劇場
7/26 19:00
7/27 14:30`,
    about: `由劇團帶領 16 位青少年演員，將文字轉化為立體的讀劇展演。選自「基隆海洋文學獎」得獎作品，包含林奕寰的〈雨男〉與陳韋縉的〈回家〉，分別探討人與環境的微妙關係，以及當代青少年的心理壓力。

演出打破傳統觀演界線，不僅是單純的朗讀，更結合聲音表情、肢體語彙與燈光音效，運用「讀劇」形式保留文學的細膩情感，同時展現劇場的想像空間，重新詮釋基隆在地的青春故事。

計畫主持人｜黃品文
執行製作｜葉智凱
舞台設計/音效執行｜陳彥竹
平面設計｜張淇雅

〈雨男〉
原作作者｜林奕寰
導演｜游博凱
演員｜衣昀、余宥澄、邱元可、林品君、葉翊暄、黃楚恩、虞皓鈞、賴為楨

〈回家〉
原作作者｜陳韋縉
導演｜葉智凱
演員｜林毓晨、林珮瑩、高昀綺、温唯岑、温昱茹、賴致嘉、蕭敏淳、韓承言`,
    videos: ["https://www.youtube.com/watch?v=jqtIR2cZOck"],
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Rain%20Man%20&%20Goes%20Home/871263_0_6m3kiYfsh.jpg", w: 3288, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Rain%20Man%20&%20Goes%20Home/871262_0_XDWGNItZ5.jpg", w: 4032, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Rain%20Man%20&%20Goes%20Home/%E9%9D%92%E5%B0%91%E5%B9%B4%E5%8A%87%E5%A0%B43_iGzocWzmhP.jpg", w: 4032, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Rain%20Man%20&%20Goes%20Home/871259_0_iU6MXLhHE.jpg", w: 4032, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Rain%20Man%20&%20Goes%20Home/871260_0_S-5MvMV7y.jpg", w: 4032, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Rain%20Man%20&%20Goes%20Home/%E9%9D%92%E5%B0%91%E5%B9%B4%E5%8A%87%E5%A0%B41_3oy81qGNo.jpg", w: 1280, h: 964 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Rain%20Man%20&%20Goes%20Home/871267_0_PbtiVr8092.jpg", w: 1293, h: 960 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Rain%20Man%20&%20Goes%20Home/871281_F5jyoo7YO.jpg", w: 1706, h: 960 },
    ],
    legacy: "dramaTeachYouth.html#popup11",
  },
  {
    slug: "anle-town",
    category: "brand",
    tags: ["舞台劇", "社區劇場"],
    years: [2024],
    title: "社區劇場《安樂小鎮》",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/anle_town/%E5%B0%81%E9%9D%A2_76vNRJhtYg.jpg?updatedAt=1737621434511", w: 3184, h: 2268 },
    scheduleTitle: "活動歷程",
    schedule: `2024年
3月 戲劇體驗活動
5月 田調參訪
6-7月《安樂小鎮》劇本創作期
8-9月 排練
10月《安樂小鎮》正式演出
10/12 (六) 14:30
10/12 (六) 19:30
地點：基隆表演藝術中心島嶼實驗劇場`,
    about: `2024社區劇場來到安樂區！帶領社區居民從戲劇體驗活動開始，到田調參訪、安樂區故事採集、劇本創作，然後進劇場排練，3位劇場演員與7位社區演員聯手打造溫暖的小鎮故事。
以基隆市安樂區作為故事舞台，在安樂區比鄰而居的兩個家庭，鄭家爸媽每天通勤台北上班；簡家爸媽則就近在大武崙工業區工作，同樣是三口之家，卻因工作的選擇有截然不同的生活模式，劇中透過人物間的對話，堆疊出安樂區自民國八〇年代起逐漸轉變的樣貌：工業區的發展、高速公路的便利、越蓋越多的社區住宅⋯⋯庸庸碌碌的日復一日，某天停下腳步，才忽然發現一切都在悄悄改變，身在轉變中的安樂區居民們，想要迎接什麼樣的未來呢？

編導｜黃品文
副導演｜黃鈺賢
演員｜陳義明、包秀蓉、羅寶玉、詹淑華、王瑞娟、曾神惠、顧郁琪、許騎凱、吳書涵、魏兆彣
舞監/燈光設計｜葉禹廷
舞台設計｜黃品文、陳彥竹
音樂設計｜黃品文、黃鈺賢
平面設計｜Ada Kang
執行製作｜裴誼宸
宣傳票務｜林佳慧
影像紀錄｜白日夢島工作室

*本活動獲「文化部媒合演藝團隊進駐演藝場所合作計畫」支持`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/anle_town/PXL_20241012_123417216_lSX7CQOldM.jpg?updatedAt=1737621434839", w: 3512, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/anle_town/PXL_20241011_082534413_97_T1nWQq.jpg?updatedAt=1737621434727", w: 4032, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/anle_town/PXL_20241011_090431578_7v_04s24z7.jpg?updatedAt=1737621434655", w: 4032, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/anle_town/PXL_20241011_085217539_iZz3x5hfZ.jpg?updatedAt=1737621434456", w: 3762, h: 2115 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/anle_town/PXL_20241011_081625843_MSLFqv-E9f.jpg?updatedAt=1737621434451", w: 4032, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/anle_town/PXL_20241011_082842383_bsK2mxtkH.jpg?updatedAt=1737621434493", w: 3442, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/anle_town/PXL_20241011_084049629_z5tClpjn5x.jpg?updatedAt=1737621434476", w: 2663, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/anle_town/PXL_20241011_085434890_j8nxmlBSd.jpg?updatedAt=1737621434330", w: 3328, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/anle_town/PXL_20241011_084902410_f8BXLcVEf.jpg?updatedAt=1737621433995", w: 1295, h: 1080 },
    ],
    legacy: "dramaTeachCommunity.html#popup6",
  },
  {
    slug: "read-play",
    category: "brand",
    tags: ["戲劇教育", "青少年劇場", "讀劇演出"],
    years: [2024],
    title: "青少年劇場-讀劇演出",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/read_play/%E5%B0%81%E9%9D%A2_l3ffshzPHc.jpg?updatedAt=1737534317627", w: 3831, h: 2873 },
    scheduleTitle: "活動歷程",
    schedule: `基隆表演藝術中心島嶼實驗劇場
7/20 (六) 19:00
7/21 (日) 14:30
演出劇目：《少年遊》、《旋風阿達》`,
    about: `長年在基隆深耕青少年戲劇教育的慾望劇團，憑藉多年教學經驗，親自為青少年設計一系列戲劇課程，循序漸進帶領青少年認識劇場、學習聲音表達、共同閱讀文本、討論青春議題、讀劇排演。
青少年們在過程中理解角色心境、拓展思維與視野、認識自我、學習表達、建立自信，在戲劇的Ｎ種可能性中，大膽嘗試，最終透過團隊合作激盪出獨一無二的舞台！

《少年遊》
原作作者｜王文華
導演｜黃品文
演員｜溫唯岑、謝念憑、林千苓、高昀綺、賴為楨、陳義方、劉庭暟

《旋風阿達》
原作作者｜林世仁
導演｜葉智凱
演員｜林顥原、溫昱茹、吳書涵、高允文、柯慶、林毓晨、林柏全

*本活動獲「文化部媒合演藝團隊進駐演藝場所合作計畫」支持`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/read_play/PXL_20240720_065425494_xC_uroTYQ.jpg?updatedAt=1737534315974", w: 4032, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/read_play/asdfaegr_tmXvBmZ4i.jpg?updatedAt=1737534317082", w: 3289, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/read_play/PXL_20240719_073203452_dmA2w9xPJ.jpg?updatedAt=1737534317241", w: 3364, h: 2168 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/read_play/PXL_20240720_061846597_jM3vYfq1s.jpg?updatedAt=1737534317431", w: 4032, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/read_play/IMG_6444_NGg6Ifu6D.jpg?updatedAt=1737534317577", w: 4032, h: 3024 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/read_play/PXL_20240720_065523612_KX9uLhAd5I.jpg?updatedAt=1737534317732", w: 3414, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/read_play/sdf%20vasfa_Au03GjuKu.jpg?updatedAt=1737534317796", w: 5712, h: 4284 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/read_play/IMG_5832_rLK4tqr0C.jpg?updatedAt=1737534317919", w: 5587, h: 4190 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/read_play/rtyfjghjk_D15OMzwsK.jpg?updatedAt=1737534318161", w: 5712, h: 4284 },
    ],
    legacy: "dramaTeachYouth.html#popup9",
  },
  {
    slug: "nuan-nuan",
    category: "brand",
    tags: ["舞台劇", "社區劇場"],
    years: [2023],
    title: "【暖暖小鎮】",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/NuanNuan/%E6%9A%96%E6%9A%96%E5%B0%8F%E9%8E%AE-1_PN7B9qNj8.jpg?updatedAt=1707381852721", w: 4032, h: 2268 },
    scheduleTitle: "活動歷程",
    schedule: `3月 戲劇體驗活動
4月 田野調查課程
5月 暖暖實地走讀踏查導覽課程
6-7月《暖暖小鎮》劇本創作期
8-9月 排練
10月《暖暖小鎮》正式演出

10/13 (五) 19:30-21:10
10/15 (日) 14:30-16:10
地點：基隆表演藝術中心島嶼實驗劇場`,
    about: `慾望劇團前進暖暖社區，帶著在地居民從肢體開發、聲音訓練、認識劇場、創意發想、田調挖掘故事、劇本創作到實際排練並進行公開演出。在專業講師們一步步帶領下，素人也可以體驗戲劇的魅力、親近劇場，透過戲劇更認識自己家鄉的故事、拉近人與人之間的距離。
慾望劇團社區劇場推出《暖暖小鎮》，邀請碇中劇團蕭正雄老師編寫劇本，以懷爾德 (Thornton Wilder)《我們的小鎮》(Our Town) 為靈感，將基隆市暖暖區作為主題，描述暖暖舊時風光：煤礦產業發達，也生產茶葉、大菁、樟腦等經濟作物，暖暖小鎮的大家勤奮工作、生活富足。然而隨著煤礦業的落沒，各項產業凋零、繁華不再，年輕人紛紛向外尋找新的出路，暖暖小鎮慢慢淡出歷史舞台。「記憶一直在，人卻只能不停往前走去。」透過戲劇，呈現回憶中閃閃發亮的暖暖，敬我們摯愛的暖暖小鎮。

原創劇本｜Thornton Wilder
改編劇本｜蕭正雄、黃品文
導 演｜黃品文
演 員｜黃鈺賢、葉智凱、吳書涵、林千苓、曾神惠、周碧華、吳麗美、王瑞娟、蔡顏鴻、林宛臻、王柳美珠
舞監/技術統籌｜葉禹廷
執行製作｜林千苓
宣傳票務｜林佳慧`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/NuanNuan/%E6%9A%96%E6%9A%96%E5%B0%8F%E9%8E%AE-1_PN7B9qNj8.jpg?updatedAt=1707381852721", w: 4032, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/NuanNuan/%E6%9A%96%E6%9A%96%E5%B0%8F%E9%8E%AE-2_Asd2ebN9J.jpg?updatedAt=1707381807029", w: 4032, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/NuanNuan/%E6%9A%96%E6%9A%96%E5%B0%8F%E9%8E%AE-3_vyHW9B3Lz.jpg?updatedAt=1707381849433", w: 4032, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/NuanNuan/%E6%9A%96%E6%9A%96%E5%B0%8F%E9%8E%AE-4_Z0saYgjbn.jpg?updatedAt=1707381850472", w: 4032, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/NuanNuan/%E6%9A%96%E6%9A%96%E5%B0%8F%E9%8E%AE-5_UalA_U1mo.jpg?updatedAt=1707381849226", w: 4032, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/NuanNuan/%E6%9A%96%E6%9A%96%E5%B0%8F%E9%8E%AE-6_NWXH0kyg6.jpg?updatedAt=1707381819587", w: 4032, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/NuanNuan/%E6%9A%96%E6%9A%96%E5%B0%8F%E9%8E%AE-7_zzfDF3mCW.jpg?updatedAt=1707381815219", w: 1687, h: 945 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/NuanNuan/%E6%9A%96%E6%9A%96%E5%B0%8F%E9%8E%AE-8_8oM9fLUmD.jpg?updatedAt=1707381859978", w: 4032, h: 3024 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/NuanNuan/%E6%9A%96%E6%9A%96%E5%B0%8F%E9%8E%AE-9_qZZ0TwxpF.jpg?updatedAt=1707381789818", w: 918, h: 960 },
    ],
    legacy: "dramaTeachCommunity.html#popup3",
  },
  {
    slug: "our-voice",
    category: "brand",
    tags: ["舞台劇", "青銀共融"],
    years: [2020, 2021],
    kicker: "藝術扎根－基隆市社區共演計畫",
    title: "《咱的聲音》",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/2021new/7_20220115_143851_0006_D-Uq0fC2U.png?ik-sdk-version=javascript-1.4.3&updatedAt=1644300961026", w: 2048, h: 1365 },
    scheduleTitle: "演出歷程",
    schedule: `2020年 基隆文化中心大廳
10/18（日）14:30

2021年 七堵國小多功能階梯視聽教室
12/18（六）14:30`,
    about: `傳說，基隆有一座「怪奇博物館」，收藏著許多基隆特有的館藏，每到午夜12點，原本沒有生命的館藏，就會幻化成「怪奇」一起甦醒……
這些怪奇有許多故事、有個性喜好、會說唱舞蹈，甚至有超能怪力。但他們也有許多心事、有一些不為人知的煩惱，他們的心聲你甘知影？是否有聆聽過他們的聲音？
「我在昭和六年就蓋好，台灣第一部好萊塢電影就是在我面前拍的！」
「我是基隆最繁華的委託行來的，以前基隆是全台灣最潮的城市！」
「我這麼好吃、長得這麼好看，竟然只是個配菜！燙青菜都漲價變40了，我還在20元！太過分了吧！」
「通勤是很痛苦又沒有意義的事。我聽過人類太多的抱怨了，我的人生好像就只有負能量而已。」
「天空被蓋起來了，我在污濁惡臭不見天日的地下河道，接收每個人的垃圾與廢水……」
基隆名產「吉古拉」最大的困擾是什麼？曾經風光的「旭川河」變成被遺棄的臭水溝，還有人記得他嗎？盛極一時的「委託行」曾經驕傲又時髦，她忘不了的過往是什麼？老紳士「林開郡洋樓」，是如何從眾人的焦點變成陰森的鬼屋？基隆人的集體記憶「通勤」又有怎麼樣的無奈心聲？
一個夜裡，怪奇們甦醒，隨著故事進展，揭開怪奇們的神秘面紗，解密他們的前世今生。他們為什麼來到「怪奇博物館」？他們的下一步又要前往何處？這一切的答案，讓《咱的聲音》回答你。

指導單位｜文化部
主辦單位｜基隆市政府
承辦單位｜基隆市文化局
執行單位｜慾望劇團

編導｜黃品文
詞曲｜黃品文
編曲｜張丞雅、陳俊昇、陳則皞
服裝設計｜陳嫺儒
燈光設計｜周鴻凱
執行製作｜鄭孟庭
排練助理｜陳彥竹、周彥邦

主要演員｜鄭孟庭、游博凱、沈柏岑、劉佳宇、林宜靜
社區演員｜謝志烽、簡曉萍、謝鳳玲、游明真、李小珊、吳美照、蔡顏鴻、呂紹姿、詹淑華、徐驊均、葉巧雯、李岳翰、劉宸碩、林佳慧`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/____1_UBka7zA1ydHS.jpg", w: 2048, h: 1368 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/____2_bmhRKi2kxJ3H.jpg", w: 2048, h: 1368 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/____3_qYO6ilrozNqH.jpg", w: 2048, h: 1368 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/____4_MY0ouStKsAUZ.jpg", w: 2048, h: 1368 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/____5_dIimvhIrgCL8.jpg", w: 2048, h: 1368 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/____6_XQDIwcUhBksS.jpg", w: 2048, h: 1368 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/____7_oRU-ZGgLawgZ.jpg", w: 2048, h: 1368 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/____8__gUmY4Ji6cEh.jpg", w: 2048, h: 1368 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/____9_SvEqFsj1pP_.jpg", w: 2048, h: 1368 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/2021new/20220115_145601_0004_jqdSbR3uYG.png?ik-sdk-version=javascript-1.4.3&updatedAt=1644300970040", w: 1365, h: 2048 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/2021new/20220115_145601_0002_s1yZVUUH8.png?ik-sdk-version=javascript-1.4.3&updatedAt=1644300970170", w: 1365, h: 2048 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/2021new/20220115_145601_0007_g02QcOU6XcR2.png?ik-sdk-version=javascript-1.4.3&updatedAt=1644300970094", w: 1365, h: 2048 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/2021new/20220115_145601_0005_trnUUGtzm.png?ik-sdk-version=javascript-1.4.3&updatedAt=1644300969477", w: 1365, h: 2048 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/2021new/20220115_145601_0000_D3uJg5l50.png?ik-sdk-version=javascript-1.4.3&updatedAt=1644300969370", w: 1365, h: 2048 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/2021new/20220115_145601_0006_3qaKEZz7Y.png?ik-sdk-version=javascript-1.4.3&updatedAt=1644300969146", w: 1365, h: 2048 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/2021new/20220115_145601_0001_cl5vJe8gK.png?ik-sdk-version=javascript-1.4.3&updatedAt=1644300969593", w: 1365, h: 2048 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/2021new/20220115_145601_0003_hehSeRgFB45F.png?ik-sdk-version=javascript-1.4.3&updatedAt=1644300969760", w: 1365, h: 2048 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/2021new/18_20220115_143851_0017_SA8aC_KSP.png?ik-sdk-version=javascript-1.4.3&updatedAt=1644300967821", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/2021new/13_20220115_143851_0012_YnlnPxc6J3T.png?ik-sdk-version=javascript-1.4.3&updatedAt=1644300967679", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/2021new/8_20220115_143851_0007_uimWVFYQW.png?ik-sdk-version=javascript-1.4.3&updatedAt=1644300966531", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/2021new/14_20220115_143851_0013_e6QaIQQbB.png?ik-sdk-version=javascript-1.4.3&updatedAt=1644300965435", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/2021new/10_20220115_143851_0009_6qZm9c7JY.png?ik-sdk-version=javascript-1.4.3&updatedAt=1644300965837", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/2021new/4_20220115_143851_0003_xsWN5hY7j.png?ik-sdk-version=javascript-1.4.3&updatedAt=1644300964473", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/2021new/7_20220115_143851_0006_D-Uq0fC2U.png?ik-sdk-version=javascript-1.4.3&updatedAt=1644300961026", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/2021new/1_20220115_143851_0000_788GCHneVrX.png?ik-sdk-version=javascript-1.4.3&updatedAt=1644300960303", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/2021new/2_20220115_143851_0001_IuhzYqntf.png?ik-sdk-version=javascript-1.4.3&updatedAt=1644300954757", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/our-voice/2021new/3_20220115_143851_0002_4kw1vir8c.png?ik-sdk-version=javascript-1.4.3&updatedAt=1644300951107", w: 2048, h: 1365 },
    ],
    legacy: "originalProductLocal.html#popup2",
  },
];
