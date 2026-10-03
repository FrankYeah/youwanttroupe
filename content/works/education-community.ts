// 由 00-plan/scripts/build-content.py 從舊站轉出（2026-10-03）。之後新增、修改作品直接改這個檔案。

import type { Work } from "@/lib/types";

// 陣列順序就是列表頁的排列順序（照舊站）
export const works: Work[] = [
  {
    slug: "three-consecutive-buildings",
    category: "education",
    sub: "community",
    years: [2025],
    title: "基隆三連棟印象之旅",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Three%20consecutive%20buildings/LINE_ALBUM_20251101%E6%BC%94%E5%87%BA%E5%89%8D%E5%8C%96%E5%A6%9D_251212_14_iOVCewSA6l.jpg", w: 1108, h: 1477 },
    scheduleTitle: "活動歷程",
    schedule: "11/01 (六) 09:00、14:00",
    about: `應雞籠文史協進會邀請，引導素人演員進行排練，將生硬的劇本文字轉化為生動的肢體語言。從慶安宮前的漳泉談判，到模仿崁仔頂魚販的喊價氣勢，甚至是三連棟內咖啡廳老闆娘的八卦閒聊。素人演員用道地的台語與生活經驗，引領觀眾走進旭川河上的時光隧道，體驗那段從「打架」到「和解」、從「討海」到「經商」的基隆發展史。

編導/講師｜葉智凱
助理講師｜梁婕恩、黃郁涵`,
    videos: ["https://www.youtube.com/watch?v=j3jtaobXrME"],
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Three%20consecutive%20buildings/LINE_ALBUM_20251101%E6%BC%94%E5%87%BA%E5%89%8D%E5%8C%96%E5%A6%9D_251212_3_vAgdbdn_p7.jpg", w: 2048, h: 1536 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Three%20consecutive%20buildings/LINE_ALBUM_20251101%E6%BC%94%E5%87%BA%E5%89%8D%E5%8C%96%E5%A6%9D_251212_15_qnDXWLuuz.jpg", w: 1108, h: 1477 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Three%20consecutive%20buildings/LINE_ALBUM_20251101%E6%BC%94%E5%87%BA%E5%89%8D%E5%8C%96%E5%A6%9D_251212_4_tvkKX51dWd.jpg", w: 2048, h: 1536 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Three%20consecutive%20buildings/LINE_ALBUM_20251101%E6%BC%94%E5%87%BA%E5%89%8D%E5%8C%96%E5%A6%9D_251212_13_zuYI80D2w.jpg", w: 1477, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Three%20consecutive%20buildings/LINE_ALBUM_20251101%E6%BC%94%E5%87%BA%E5%89%8D%E5%8C%96%E5%A6%9D_251212_6_rBJnt-wKo.jpg", w: 1280, h: 957 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Three%20consecutive%20buildings/LINE_ALBUM_20251101%E6%BC%94%E5%87%BA%E5%89%8D%E5%8C%96%E5%A6%9D_251212_10_cOl1psidT.jpg", w: 1477, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Three%20consecutive%20buildings/LINE_ALBUM_1030_251212_1_KnG5Ns1P2.jpg", w: 1108, h: 1477 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Three%20consecutive%20buildings/LINE_ALBUM_20251101%E6%BC%94%E5%87%BA%E5%89%8D%E5%8C%96%E5%A6%9D_251212_14_iOVCewSA6l.jpg", w: 1108, h: 1477 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Three%20consecutive%20buildings/LINE_ALBUM_20251101%E6%BC%94%E5%87%BA%E5%89%8D%E5%8C%96%E5%A6%9D_251212_8_Ab_2HSrxV2.jpg", w: 2048, h: 1536 },
    ],
    legacy: "dramaTeachCommunity.html#popup11",
  },
  {
    slug: "wufu-community",
    category: "education",
    sub: "community",
    years: [2025],
    title: "《福氣匯五福》五福社區劇場",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Wufu%20Community/LINE_ALBUM_114.10.26%E5%9F%BA%E9%9A%86%E5%B8%82%E7%A4%BE%E9%80%A0%E8%81%AF%E5%90%88%E6%88%90%E6%9E%9C%E5%B1%95_251027_1_JgaO8GDoi.jpg", w: 2048, h: 1152 },
    scheduleTitle: "活動歷程",
    schedule: `10/22 (三) 五福里民活動中心
10/26 (日) 海洋廣場`,
    about: `慾望劇團帶領五福社區居民，透過戲劇與節奏，譜出屬於他們的社區故事。這群素人演員拿起鼓棒，用最熱情的節奏告訴大家五福社區的秘密。故事從離家工作的女兒小婷返鄉開始，原本以為枯燥的養老生活，卻在長輩們的帶領下，發現社區竟然是座生態大寶庫！這裡有像煙火般綻放的鐘萼木、十三種青蛙組成的天然交響樂團，還有每天清晨的環湖健走，劇中搭配《四季紅》、《加油歌》與《小手拉大手》等歌曲的打擊樂演出，演繹出五福社區獨有的五種福氣：健康的生活、平安的社區、自然的環境、溫暖的人情，以及居民們攜手創造的幸福。

編導/講師｜黃品文
助理講師｜林漢予`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Wufu%20Community/IMG_20250922_140008_S5L0DoeJa.jpg", w: 4000, h: 3000 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Wufu%20Community/IMG_20250915_145943_reWBNRdIiO.jpg", w: 4000, h: 3000 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Wufu%20Community/IMG_20251026_131535_c-RGjbiLO.jpg", w: 4000, h: 3000 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Wufu%20Community/IMG_20250915_150028_6MBjH2lvd.jpg", w: 4000, h: 3000 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Wufu%20Community/LINE_ALBUM_114.10.26%E5%9F%BA%E9%9A%86%E5%B8%82%E7%A4%BE%E9%80%A0%E8%81%AF%E5%90%88%E6%88%90%E6%9E%9C%E5%B1%95_251027_3_gUAZRj4tZ.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Wufu%20Community/IMG_20251022_145708_aPig9JakP.jpg", w: 1920, h: 1080 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Wufu%20Community/LINE_ALBUM_114.10.26%E5%9F%BA%E9%9A%86%E5%B8%82%E7%A4%BE%E9%80%A0%E8%81%AF%E5%90%88%E6%88%90%E6%9E%9C%E5%B1%95_251027_1_JgaO8GDoi.jpg", w: 2048, h: 1152 },
    ],
    legacy: "dramaTeachCommunity.html#popup10",
  },
  {
    slug: "zhongzheng-town",
    category: "education",
    sub: "community",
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
    slug: "cormorants-come-home",
    category: "education",
    sub: "community",
    years: [2024],
    title: "《鸕鶿回家了》五福社區劇場",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/cormorants_come_home/%E5%B0%81%E9%9D%A2_PHg24M4t3_.jpg?updatedAt=1737645176093", w: 1536, h: 2048 },
    scheduleTitle: "活動歷程",
    schedule: `2024年
10/30 (三) 五福社區成果展
11/02（六）基隆社造成果展`,
    about: `以五福社區特色候鳥「鸕鶿」比喻當地通勤族的日常，穿插具有當代特色的歌曲、搭配打擊樂團的表演與舞蹈演出，傳遞「家」的重要性與歸屬感，也以鸕鶿「逆風飛行」的特性，呼應現代通勤族在辛苦生活中追求夢想的過程。

編導｜黃品文
助教｜林千苓`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/cormorants_come_home/IMG_6895__CRO4pLQ9.jpg?updatedAt=1737645176310", w: 2048, h: 1536 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/cormorants_come_home/IMG20241030145736_zEhPzuoFq.jpg?updatedAt=1737645176174", w: 2048, h: 1536 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/cormorants_come_home/IMG20241030145453_vyyM_9nucy.jpg?updatedAt=1737645176067", w: 2048, h: 1536 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/cormorants_come_home/IMG20241030130447_lhluy8tZ0.jpg?updatedAt=1737645176062", w: 2048, h: 1536 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/cormorants_come_home/IMG20241030133030_rUb6yTZik.jpg?updatedAt=1737645176041", w: 2048, h: 1536 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/cormorants_come_home/B_LUAb-m0QP.jpg?updatedAt=1737645175925", w: 2048, h: 1536 },
    ],
    legacy: "dramaTeachCommunity.html#popup8",
  },
  {
    slug: "cross-harbor-theater",
    category: "education",
    sub: "community",
    years: [2024],
    title: "《過阮的港》過港社區劇場",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/cross_harbor_theater/%E5%B0%81%E9%9D%A2_UsqFMTk_M.jpg?updatedAt=1737623106687", w: 1705, h: 959 },
    scheduleTitle: "活動歷程",
    schedule: `2024年
10/16 (三) 暖暖社區營造成果展`,
    about: `《過阮的港》是慾望劇團為過港社區量身打造的故事。過港，是早期暖暖與基隆市區互通物資必經的一條過道，來往的人形形色色，經歷漳泉械鬥、清法戰爭、外省眷村、外來移民等過程，淬鍊出豐富溫暖的人情文化。
慾望劇團帶領過港社區居民一起經歷三個月的排練期，完成這齣15分鐘的短劇，搭配謝銘祐老師的歌曲〈過阮的港〉，呈現溫暖動人的舞台。

編導｜黃品文
執行製作｜裴誼宸
演員｜張清爽、方品雯、張李笑、王文雪、王柳美珠、蔡顏鴻、周碧華、李翰儒、葉智凱`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/cross_harbor_theater/PXL_20241016_031842889_lk5rFQOPb.jpg?updatedAt=1737623108163", w: 3652, h: 2100 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/cross_harbor_theater/PXL_20241016_030710387_OUFjtsvxJM.jpg?updatedAt=1737623108073", w: 4032, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/cross_harbor_theater/PXL_20241016_032344992_LUEpine1l.jpg?updatedAt=1737623108013", w: 2903, h: 1896 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/cross_harbor_theater/PXL_20241016_030359438_W0wo3ndl4.jpg?updatedAt=1737623107909", w: 2654, h: 2008 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/cross_harbor_theater/PXL_20241016_031246508_DeFOoQiXJ.jpg?updatedAt=1737623107731", w: 1920, h: 1080 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/cross_harbor_theater/PXL_20241016_030543836_FKTy4dytmw.jpg?updatedAt=1737623107430", w: 1495, h: 1080 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/cross_harbor_theater/PXL_20241016_030843435_-utuWsv0Nt.jpg?updatedAt=1737623107510", w: 1590, h: 1054 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/cross_harbor_theater/PXL_20241016_030244583_nqljBNN93.jpg?updatedAt=1737623107331", w: 1441, h: 1076 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/cross_harbor_theater/S__65675297_0_eIKOV4XWN.jpg?updatedAt=1737623106928", w: 1706, h: 960 },
    ],
    legacy: "dramaTeachCommunity.html#popup7",
  },
  {
    slug: "anle-town",
    category: "education",
    sub: "community",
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
    slug: "weituohang-walk",
    category: "education",
    sub: "community",
    years: [2024],
    title: "委託行街區-基隆戲劇走讀",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Commissioned/%E5%B0%81%E9%9D%A2_9SRQewo5r.jpg?updatedAt=1737599613873", w: 2364, h: 1773 },
    scheduleTitle: "活動歷程",
    schedule: `2024年
8/17 (六)
林開郡洋樓→崁仔頂→委託行街區`,
    about: `透過走讀導覽、文史教育及戲劇演出的方式，傳承關於基隆委託行大商圈內的知識。計畫除了持續培養在地的表演素人之外，還將基隆港口、委託行、崁仔頂漁市、酒吧...等故事串連起來編成定目劇，由在地居民演出基隆風華時代的劇情，讓來到基隆的人能夠在走讀過程裡更能沉浸在大時代的情境中。

編劇｜黃品文、葉智凱
導演｜葉智凱`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Commissioned/LINE_ALBUM_2024817_241215_4_YPG5FZWTi.jpg?updatedAt=1737599613927", w: 1108, h: 1477 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Commissioned/LINE_ALBUM_2024817_241215_6_rm5twWgTd.jpg?updatedAt=1737599614828", w: 1477, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Commissioned/LINE_ALBUM_2024817_241215_1_qqS71xZKt.jpg?updatedAt=1737599614021", w: 1108, h: 1477 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Commissioned/LINE_ALBUM_2024817_241215_2_qrzuhO4DE.jpg?updatedAt=1737599615274", w: 1108, h: 1477 },
    ],
    legacy: "dramaTeachCommunity.html#popup5",
  },
  {
    slug: "never-sleeps",
    category: "education",
    sub: "community",
    years: [2023],
    title: "《熊蝦趴的不夜城》",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/NeverSleeps/%E7%86%8A%E8%9D%A6%E8%B6%B4%E7%9A%84%E4%B8%8D%E5%A4%9C%E5%9F%8E-1_OCYsmFYU0A.jpg?updatedAt=1707449139883", w: 981, h: 691 },
    scheduleTitle: "活動歷程",
    schedule: `2023年 委託行街區
06/24（六）14:00`,
    about: `由委託行街區主辦的戲劇工作坊活動，慾望劇團受邀擔任講師，帶著社區的朋友們，一起進行戲劇體驗課程、城市走讀導覽、共創及排練，完成《熊蝦趴的不夜城》劇本，並且在基隆委託行街區公開演出。將舊時繁華的委託行街區、基隆獨特的咖啡廳文化以及越夜越熱鬧的崁仔頂魚市場等場景透過戲劇生動呈現給觀眾。

講師：黃品文／助理講師：葉智凱`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/NeverSleeps/%E7%86%8A%E8%9D%A6%E8%B6%B4%E7%9A%84%E4%B8%8D%E5%A4%9C%E5%9F%8E-1_OCYsmFYU0A.jpg?updatedAt=1707449139883", w: 981, h: 691 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/NeverSleeps/%E7%86%8A%E8%9D%A6%E8%B6%B4%E7%9A%84%E4%B8%8D%E5%A4%9C%E5%9F%8E-2_L6YHeD0kBH.jpg?updatedAt=1707449140023", w: 1280, h: 720 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/NeverSleeps/%E7%86%8A%E8%9D%A6%E8%B6%B4%E7%9A%84%E4%B8%8D%E5%A4%9C%E5%9F%8E-3_VR7SidCri.jpg?updatedAt=1707449142870", w: 1451, h: 977 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/NeverSleeps/%E7%86%8A%E8%9D%A6%E8%B6%B4%E7%9A%84%E4%B8%8D%E5%A4%9C%E5%9F%8E-4_D4g_alD5HL.jpg?updatedAt=1707449140019", w: 844, h: 704 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/NeverSleeps/%E7%86%8A%E8%9D%A6%E8%B6%B4%E7%9A%84%E4%B8%8D%E5%A4%9C%E5%9F%8E-5_3CNKv1OBY.jpg?updatedAt=1707449142466", w: 1017, h: 730 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/NeverSleeps/%E7%86%8A%E8%9D%A6%E8%B6%B4%E7%9A%84%E4%B8%8D%E5%A4%9C%E5%9F%8E-6_4EMgtYKA0.jpg?updatedAt=1707449142384", w: 1280, h: 964 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/NeverSleeps/%E7%86%8A%E8%9D%A6%E8%B6%B4%E7%9A%84%E4%B8%8D%E5%A4%9C%E5%9F%8E-7_YcmtMPzH0.jpg?updatedAt=1707449139920", w: 1025, h: 701 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/NeverSleeps/%E7%86%8A%E8%9D%A6%E8%B6%B4%E7%9A%84%E4%B8%8D%E5%A4%9C%E5%9F%8E-8_fUa26DOfdB.jpg?updatedAt=1707449142666", w: 1269, h: 952 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/NeverSleeps/%E7%86%8A%E8%9D%A6%E8%B6%B4%E7%9A%84%E4%B8%8D%E5%A4%9C%E5%9F%8E-9_gBBKSCZzc.jpg?updatedAt=1707449142478", w: 2048, h: 1439 },
    ],
    legacy: "dramaTeachCommunity.html#popup4",
  },
  {
    slug: "nuan-nuan",
    category: "education",
    sub: "community",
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
    slug: "entrusting-bank",
    category: "education",
    sub: "community",
    years: [2022],
    title: "《巷仔內的委託行》",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/EntrustingBank/entrusting_bank8_RODep1Jo7A.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675336058705", w: 2048, h: 1656 },
    scheduleTitle: "演出歷程",
    schedule: `2022年 委託行街區
08/21（日）15:00-16:00
10/29（六）18:00-19:00`,
    about: "由慾望劇團帶著社區的朋友們，歷經 2 次體驗課程、6 場共創及排練工作坊，共創劇本《巷仔內的委託行》，並且在基隆委託行街區公開演出。觀眾在劇中角色的帶領下，穿梭在委託行巷弄間，看角色們在大街上載歌載舞、在委託行外殺價、在黑暗巷弄間帶貨過海關，重現舊時委託行風情。",
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/EntrustingBank/entrusting_bank1_SwZ07eoilx.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675336057536", w: 2048, h: 1325 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/EntrustingBank/entrusting_bank2_HqQ2U4IDZx.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675336057539", w: 2048, h: 1417 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/EntrustingBank/entrusting_bank3_13WoM8_L5.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675336057427", w: 2048, h: 1367 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/EntrustingBank/entrusting_bank4_5gEYzfzC-.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675336057494", w: 2048, h: 1851 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/EntrustingBank/entrusting_bank5_eQ0yxTvgT.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675336057597", w: 2048, h: 1210 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/EntrustingBank/entrusting_bank6_9E_NBJvt1.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675336058633", w: 2048, h: 1785 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/EntrustingBank/entrusting_bank7_cGBiSLXHvO.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675336057748", w: 2048, h: 1421 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/EntrustingBank/entrusting_bank8_RODep1Jo7A.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675336058705", w: 2048, h: 1656 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/EntrustingBank/entrusting_bank9_VDzmS8KF8.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675336057488", w: 2048, h: 1152 },
    ],
    legacy: "dramaTeachCommunity.html#popup1",
  },
  {
    slug: "haocuobian",
    category: "education",
    sub: "community",
    years: [2022],
    title: "【一百分的好厝邊-社區劇場成果展】",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Haocuobian/Haocuobian-1_PjWRtkSoA.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675336970758", w: 2048, h: 1242 },
    scheduleTitle: "演出歷程",
    schedule: `2022年 基隆百福五堵國小風雨操場
10/30（日）14:00-17:00`,
    about: "慾望劇團與百福社區合作，從田調到戲劇共創，將百福社區居民的生活經歷寫成三齣短劇---《倒楣的一天》、《百福車站摸黑探險》、《百福白日夢》。社區素人演員透過短劇演出，敘述百福日常生活遇到的問題，短劇間穿插與民眾的互動問答，也邀請民眾於留言板寫下社區現有問題及期待改善方向。",
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Haocuobian/Haocuobian-1_PjWRtkSoA.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675336970758", w: 2048, h: 1242 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Haocuobian/Haocuobian-2_Y_bU7HZQ9b.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675336971174", w: 2048, h: 1502 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Haocuobian/Haocuobian-3__ecky3hX-.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675336970780", w: 2048, h: 1391 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Haocuobian/Haocuobian-4_lUJeAXSug.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675336970547", w: 2048, h: 1436 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/community/Haocuobian/Haocuobian-5_tw1bieqyh.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675336972454", w: 2048, h: 1441 },
    ],
    legacy: "dramaTeachCommunity.html#popup2",
  },
];
