// 戲劇培育。2026-12-16 照劇團的 Excel 改成新分類（四大業務分類＋標籤），從舊站轉出的 8 個檔重組成 4 個。
// 之後新增、修改作品直接改這個檔案；分類、標籤的定義在 content/categories.ts。

import type { Work } from "@/lib/types";

// 陣列順序就是列表頁的排列順序：越新越前面
export const works: Work[] = [
  {
    slug: "little-guide",
    category: "education",
    tags: ["戲劇教育", "邀演合作"],
    years: [2026],
    title: "2026 鷄籠中元祭『小小解說員』培訓夏令營",
    cover: { src: "/photos/little-guide/01.webp", w: 1600, h: 1355 },
    scheduleTitle: "活動歷程",
    schedule: `2026
08/13 (四)~08/15 (六) 基隆表演藝術中心`,
    about: `由基隆市文化觀光局圖書資訊科主辦，慾望劇團專業師資帶領，透過三天充滿創意的體驗課程，讓國小四年級至國中七年級學員深入認識家鄉百年民俗文化。
營隊內容結合知識探索、實地走讀與戲劇表演，學員不僅能學習「15道款待鬼朋友的方式」、親手製作傳統「看桌米雕」供品，更實地走訪主普壇、慶安宮等中元祭重要場域。在慾望劇團的引導下，孩子們分組編創中元故事、進行肢體與口語表達訓練，最終站上基隆表演藝術中心舞台展現成果，化身自信又有溫度的在地文化小小解說員。

■製作名單

製作人｜黃品文
執行製作｜林宛臻
隊輔講師｜楊尹寧、林冠伶、吳書涵
青年小助手｜溫唯岑、黃柏修、朱語晴
合作講師｜鄭十一、余庭萱
主辦單位｜基隆市文化觀光局圖資科`,
    photos: [
      { src: "/photos/little-guide/01.webp", w: 1600, h: 1355 },
      { src: "/photos/little-guide/02.webp", w: 1600, h: 1423 },
      { src: "/photos/little-guide/03.webp", w: 1600, h: 1200 },
      { src: "/photos/little-guide/04.webp", w: 1600, h: 1212 },
      { src: "/photos/little-guide/05.webp", w: 1600, h: 1362 },
      { src: "/photos/little-guide/06.webp", w: 1600, h: 1346 },
    ],
    // 2026-12-16 劇團 Excel「2026 作品新增與修改」新增
  },
  {
    slug: "island-explorers",
    category: "education",
    tags: ["戲劇教育"],
    years: [2026],
    title: "島嶼探險隊 暑期兒童戲劇營",
    cover: { src: "/photos/island-explorers/01.webp", w: 1600, h: 1200 },
    scheduleTitle: "活動歷程",
    schedule: `2026
07/07 (二)~07/09(四) 基隆表演藝術中心 島嶼實驗劇場`,
    about: `慾望帶領 18 位國小三至五年級學員展開三天的劇場探險。孩子們從破冰遊戲與劇場導覽出發，認識舞台、燈光與音效運作，並親手製作演出道具。
營隊改編本團原創舞台劇《森林國小不一樣》，透過轉學生白鼻心「白白」遇見愛打球的野兔、愛讀書的猴子與愛做家事也大方流淚的黑鳶，引導孩子在分組讀劇與唱跳排練中思考：喜好、才能與情緒表達，無須受限於性別框架。最終日，三組學員在專業燈光音效下正式登台，向家長展現自信閃耀的排練成果。

■製作名單

製作人｜黃品文
執行製作｜林宛臻
隊輔講師｜楊尹寧、鄭孟庭、游博凱
青年小助手｜溫唯岑、李雅傑、黃柏修
技術人員｜林漢予`,
    photos: [
      { src: "/photos/island-explorers/01.webp", w: 1600, h: 1200 },
      { src: "/photos/island-explorers/02.webp", w: 1600, h: 1200 },
      { src: "/photos/island-explorers/03.webp", w: 1600, h: 1200 },
      { src: "/photos/island-explorers/04.webp", w: 1600, h: 1200 },
    ],
    // 2026-12-16 劇團 Excel「2026 作品新增與修改」新增
  },
  {
    slug: "three-consecutive-buildings",
    category: "education",
    tags: ["走讀劇場", "社造活動"],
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
    tags: ["社造活動"],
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
    slug: "yingyuan-drama-club",
    category: "education",
    tags: ["戲劇教育"],
    years: [2025],
    title: "「英緣劇會,Act-ion」夏日英語劇場營",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Yingyuan%20Drama%20Club/IMG_0246_5ERfNJU8F.jpeg?updatedAt=1770594652042", w: 4032, h: 3024 },
    hero: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Yingyuan%20Drama%20Club/IMG_0154%20(1)_D1TGvqTl9.jpeg?updatedAt=1770594652285", w: 4032, h: 3024 },
    scheduleTitle: "活動歷程",
    schedule: "07/14 (一)～07/17(四)",
    about: `應基隆資優中心邀請，籌辦青少年夏日英語劇場營活動，結合「戲劇教育」與「雙語環境」，引導學員跳脫既有框架，在實作中激發創造潛能並拓展思考維度。透過分組共創的過程，學員不僅體驗了表演藝術的魅力，更在互動中強化了表達自我觀點與傾聽他人意見的團隊協作能力。

製作名單
講師｜黃品文
助理講師｜楊尹寧、林冠伶、吳書涵、潘奕豪
幕後執行｜王詠騰`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Yingyuan%20Drama%20Club/IMG_0154%20(1)_D1TGvqTl9.jpeg?updatedAt=1770594652285", w: 4032, h: 3024 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Yingyuan%20Drama%20Club/IMG_0064%20(1)_wtfLLD8Zt.jpeg?updatedAt=1770594651766", w: 4032, h: 3024 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Yingyuan%20Drama%20Club/IMG_0071_wiW9ukHtI.jpeg?updatedAt=1770594652235", w: 4032, h: 3024 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Yingyuan%20Drama%20Club/IMG_0120%20(2)_I1IhHnYIK.jpeg?updatedAt=1770594652061", w: 4032, h: 3024 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Yingyuan%20Drama%20Club/IMG_0246_5ERfNJU8F.jpeg?updatedAt=1770594652042", w: 4032, h: 3024 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Yingyuan%20Drama%20Club/IMG_0087_vKIKGTifo.jpeg?updatedAt=1770594650772", w: 4032, h: 3024 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Yingyuan%20Drama%20Club/IMG_0108_449uQm_qg.jpeg?updatedAt=1770594649606", w: 4032, h: 3024 },
    ],
    legacy: "dramaTeachYouth.html#popup10",
  },
  {
    slug: "cormorants-come-home",
    category: "education",
    tags: ["社造活動"],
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
    tags: ["社造活動"],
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
    slug: "weituohang-walk",
    category: "education",
    tags: ["走讀劇場", "社造活動"],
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
    slug: "teacher-training-program",
    category: "education",
    tags: ["戲劇教育"],
    years: [2024],
    title: "戲劇花園 - 種子戲劇教師培訓計畫",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/teacher-training-program/%E5%B0%81%E9%9D%A2_kWRDC993z.jpg?updatedAt=1737600402399", w: 4096, h: 3072 },
    scheduleTitle: "活動歷程",
    schedule: `6-10 月
戲劇教學培育課程
10/26【童遊戲劇樂翻天】兒童戲劇活動 國小1-3年級專場『跟著老師動次動』
10/27【童遊戲劇樂翻天】兒童戲劇活動 國小4-6年級專場『想像力就是你的超能力』`,
    about: `慾望劇團精心設計系列戲劇教學課程，希望能培育出優秀的基隆戲劇教師，讓從事藝術教學者能一同交流，成長提升；也讓有興趣成為種子教師、或有開課需求的人，能夠學習「初階」技巧，透過本計畫，與劇團資深師資，一同探索戲劇教學的各個面向，從劇場遊戲的體驗、創造教案到實驗教學等實踐活動，協助學員建立一套教學基礎，期待參與本計畫的學員們能為基隆戲劇教育注入新的活力與創意，共同攜手在這片綠意盎然的戲劇花園中，散布戲劇的種子，收穫未來的豐盛果實。

*本計畫獲選113年基隆市學習型城市計畫`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/teacher-training-program/IMG20240727154342_KB2v277uI.jpg?updatedAt=1737600402863", w: 4096, h: 3072 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/teacher-training-program/IMG20240713150445_nlWpI00V3.jpg?updatedAt=1737600402820", w: 4096, h: 3072 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/teacher-training-program/IMG20240824142607_q-Uk5gIIg.jpg?updatedAt=1737600402827", w: 4096, h: 3072 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/teacher-training-program/IMG20240921154701_I6Ks-kCRPM.jpg?updatedAt=1737600402740", w: 4096, h: 3072 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/teacher-training-program/IMG20240727162341_Ixc1SyDZg.jpg?updatedAt=1737600402657", w: 4096, h: 3072 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/teacher-training-program/IMG20240921155951_2LBFN3YHk.jpg?updatedAt=1737600402446", w: 3264, h: 2448 },
    ],
    legacy: "dramaTeachWorkshop.html#popup10",
  },
  {
    slug: "nuannuan-high-school",
    category: "education",
    tags: ["戲劇教育", "邀演合作"],
    years: [2023],
    title: "暖暖高中兒童戲劇營",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/%20Nuannuan_High_School/%E6%9A%96%E6%9A%96%E9%AB%98%E4%B8%AD%E5%85%92%E7%AB%A5%E6%88%B2%E5%8A%87%E7%87%9F-6_1ykuQcdAF.jpg?updatedAt=1707451452059", w: 2048, h: 1348 },
    scheduleTitle: "活動歷程",
    schedule: `2023年
07/18-07/19 市立暖暖高中`,
    about: "慾望劇團與暖暖高中國中部合作，為五六年級的孩子舉辦了兒童戲劇營。營隊以暖暖地區過去非常重要的煤礦文化為主題，讓孩子們透過遊戲贏得煤礦相關的元素，再以「煤礦」作為最終呈現演出的主題，各小組腦力激盪將煤礦元素編寫進劇本中，完成有趣又充滿想像力的的小品戲劇。",
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/%20Nuannuan_High_School/%E6%9A%96%E6%9A%96%E9%AB%98%E4%B8%AD%E5%85%92%E7%AB%A5%E6%88%B2%E5%8A%87%E7%87%9F-1_p6HeSQ0FA.jpg?updatedAt=1707451452044", w: 2048, h: 1537 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/%20Nuannuan_High_School/%E6%9A%96%E6%9A%96%E9%AB%98%E4%B8%AD%E5%85%92%E7%AB%A5%E6%88%B2%E5%8A%87%E7%87%9F-2_zY4s3z8Fhu.jpg?updatedAt=1707451452215", w: 2048, h: 1351 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/%20Nuannuan_High_School/%E6%9A%96%E6%9A%96%E9%AB%98%E4%B8%AD%E5%85%92%E7%AB%A5%E6%88%B2%E5%8A%87%E7%87%9F-3_1_Mrfx1Cs.jpg?updatedAt=1707451452522", w: 2048, h: 1483 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/%20Nuannuan_High_School/%E6%9A%96%E6%9A%96%E9%AB%98%E4%B8%AD%E5%85%92%E7%AB%A5%E6%88%B2%E5%8A%87%E7%87%9F-4_WAll9cwHF.jpg?updatedAt=1707451451855", w: 2048, h: 1546 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/%20Nuannuan_High_School/%E6%9A%96%E6%9A%96%E9%AB%98%E4%B8%AD%E5%85%92%E7%AB%A5%E6%88%B2%E5%8A%87%E7%87%9F-5_zSjgKuOGg.jpg?updatedAt=1707451451814", w: 2048, h: 1536 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/%20Nuannuan_High_School/%E6%9A%96%E6%9A%96%E9%AB%98%E4%B8%AD%E5%85%92%E7%AB%A5%E6%88%B2%E5%8A%87%E7%87%9F-6_1ykuQcdAF.jpg?updatedAt=1707451452059", w: 2048, h: 1348 },
    ],
    legacy: "dramaTeachChild.html#popup4",
  },
  {
    slug: "weituohang-summer-camp",
    category: "education",
    tags: ["戲劇教育", "邀演合作"],
    years: [2023],
    title: "委託行兒童夏令營",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/Commissioned_Children_s_Camp/%E5%A7%94%E8%A8%97%E8%A1%8C%E5%85%92%E7%AB%A5%E7%87%9F-9_Er02bzlyAO.jpg?updatedAt=1707450834101", w: 2048, h: 1677 },
    scheduleTitle: "演出歷程",
    schedule: `2023年
07/03-07/05 委託行街區`,
    about: "慾望劇團與委託行街區及水村坊共同合作，帶來為期三天的營隊活動，帶小朋友走闖委託行街區。透過闖關遊戲認識委託行故事，學習自製道具、小組共創編劇、進行戲劇排練，最後在委託行街區公開演出。",
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/Commissioned_Children_s_Camp/%E5%A7%94%E8%A8%97%E8%A1%8C%E5%85%92%E7%AB%A5%E7%87%9F-1_l3sJCT3QXw.jpg?updatedAt=1707450833629", w: 2048, h: 1536 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/Commissioned_Children_s_Camp/%E5%A7%94%E8%A8%97%E8%A1%8C%E5%85%92%E7%AB%A5%E7%87%9F-2_ANABqpB0x.jpg?updatedAt=1707450833835", w: 2048, h: 1566 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/Commissioned_Children_s_Camp/%E5%A7%94%E8%A8%97%E8%A1%8C%E5%85%92%E7%AB%A5%E7%87%9F-3_r5TFtwsnn.jpg?updatedAt=1707450832527", w: 2048, h: 1542 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/Commissioned_Children_s_Camp/%E5%A7%94%E8%A8%97%E8%A1%8C%E5%85%92%E7%AB%A5%E7%87%9F-4_Y67KNrEef.jpg?updatedAt=1707450833674", w: 2048, h: 1542 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/Commissioned_Children_s_Camp/%E5%A7%94%E8%A8%97%E8%A1%8C%E5%85%92%E7%AB%A5%E7%87%9F-5_FeJpJfnn1k.jpg?updatedAt=1707450833967", w: 2048, h: 1565 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/Commissioned_Children_s_Camp/%E5%A7%94%E8%A8%97%E8%A1%8C%E5%85%92%E7%AB%A5%E7%87%9F-6_8Zs7xNvCtu.jpg?updatedAt=1707450833575", w: 2048, h: 1849 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/Commissioned_Children_s_Camp/%E5%A7%94%E8%A8%97%E8%A1%8C%E5%85%92%E7%AB%A5%E7%87%9F-7_JSUjb8mvT.jpg?updatedAt=1707450833099", w: 2048, h: 1687 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/Commissioned_Children_s_Camp/%E5%A7%94%E8%A8%97%E8%A1%8C%E5%85%92%E7%AB%A5%E7%87%9F-8_1_uTWl-xp.jpg?updatedAt=1707450834070", w: 2048, h: 1758 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/Commissioned_Children_s_Camp/%E5%A7%94%E8%A8%97%E8%A1%8C%E5%85%92%E7%AB%A5%E7%87%9F-9_Er02bzlyAO.jpg?updatedAt=1707450834101", w: 2048, h: 1677 },
    ],
    legacy: "dramaTeachChild.html#popup3",
  },
  {
    slug: "never-sleeps",
    category: "education",
    tags: ["社造活動"],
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
    slug: "island-experimental",
    category: "education",
    tags: ["戲劇教育"],
    years: [2023],
    title: "島嶼實驗劇場的５種開箱方式",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/island-experimental/%E5%B3%B6%E5%B6%BC%E9%96%8B%E7%AE%B1-7_8aZTEUHQ8.jpg?updatedAt=1707448290133", w: 2048, h: 1536 },
    scheduleTitle: "活動歷程",
    schedule: `04/08 (六) ２根柱子是礙眼還是愛演？
05/13 (六) Ｎ面舞台多重宇宙
06/10 (六) 從前台演到後台－移動式劇場
07/08 (六) 貓道上也能演戲？
07/29 (六) 走進劇場施展魔法－兒童場`,
    about: `基隆唯一一座黑盒子劇場「島嶼實驗劇場」，睽違兩年半重新開幕，慾望劇團準備了５種不同主題的戲劇工作坊來開箱這個巨大黑盒子。五位專業的講師，透過各種有趣的劇場遊戲，帶領學員從肢體、聲音和表情等方面進行探索和實驗，並結合島嶼實驗劇場的場地特色來進行小組呈現。

講師：曾國豪、蕭正雄、葉禹廷、李玉嵐、黃品文`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/island-experimental/%E5%B3%B6%E5%B6%BC%E9%96%8B%E7%AE%B1-1_LooHqDNY_.jpg?updatedAt=1707448284347", w: 2048, h: 1154 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/island-experimental/%E5%B3%B6%E5%B6%BC%E9%96%8B%E7%AE%B1-2_CdCypHFWH.jpg?updatedAt=1707448289893", w: 2048, h: 1549 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/island-experimental/%E5%B3%B6%E5%B6%BC%E9%96%8B%E7%AE%B1-3_VygponCIt.jpg?updatedAt=1707448289526", w: 2048, h: 1641 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/island-experimental/%E5%B3%B6%E5%B6%BC%E9%96%8B%E7%AE%B1-4_hspUs_QmA.jpg?updatedAt=1707448284236", w: 2048, h: 1392 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/island-experimental/%E5%B3%B6%E5%B6%BC%E9%96%8B%E7%AE%B1-5_soJWz_m0S3.jpg?updatedAt=1707448288142", w: 2048, h: 1504 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/island-experimental/%E5%B3%B6%E5%B6%BC%E9%96%8B%E7%AE%B1-6_8xJu4LItp.jpg?updatedAt=1707448284966", w: 2048, h: 1536 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/island-experimental/%E5%B3%B6%E5%B6%BC%E9%96%8B%E7%AE%B1-7_8aZTEUHQ8.jpg?updatedAt=1707448290133", w: 2048, h: 1536 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/island-experimental/%E5%B3%B6%E5%B6%BC%E9%96%8B%E7%AE%B1-8_qB-JPibsV.jpg?updatedAt=1707448284172", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/island-experimental/%E5%B3%B6%E5%B6%BC%E9%96%8B%E7%AE%B1-9_QggO-0K-RE.jpg?updatedAt=1707448289635", w: 2048, h: 1536 },
    ],
    legacy: "dramaTeachWorkshop.html#popup9",
  },
  {
    slug: "2023-golden-years",
    category: "education",
    tags: ["戲劇教育"],
    years: [2023],
    title: "第23屆 花樣年華全國青少年戲劇節 陪伴團隊",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Golden_years/2023/%E8%8A%B123-1_TjIUor9Fq.jpg?updatedAt=1707380204856", w: 2048, h: 1536 },
    scheduleTitle: "活動歷程",
    schedule: `1/28-29 太平國小
基隆青少年戲劇營
2~4月 基隆表演藝術中心島嶼實驗劇場
開設28堂系列課程及陪伴會議`,
    about: "慾望劇團擔任「第23屆花樣年華全國青少年戲劇節」基隆陪伴團隊，帶領參賽的高中生們，進行全方位的戲劇培訓，從肢體表演、舞台技術、劇本創作、燈光音樂執行、行政企劃等都有完整課程，並且開辦主題講座及探索課程，讓學生吸取戲劇相關領域前輩的經驗並學習探索自我感受。",
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Golden_years/2023/%E8%8A%B123-1_TjIUor9Fq.jpg?updatedAt=1707380204856", w: 2048, h: 1536 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Golden_years/2023/%E8%8A%B123-2_NV70s4otv.jpg?updatedAt=1707380205396", w: 2048, h: 1560 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Golden_years/2023/%E8%8A%B123-3_JJbp4b6SLm.jpg?updatedAt=1707380206416", w: 1447, h: 1090 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Golden_years/2023/%E8%8A%B123-4_Zjx_1tu7_.jpg?updatedAt=1707380206430", w: 2048, h: 1789 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Golden_years/2023/%E8%8A%B123-5_npOHMC4wR.jpg?updatedAt=1707380205467", w: 895, h: 741 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Golden_years/2023/%E8%8A%B123-6_keSk2-YLX.jpg?updatedAt=1707380210290", w: 4032, h: 3024 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Golden_years/2023/%E8%8A%B123-7_76iFqfok_.jpg?updatedAt=1707380206331", w: 1222, h: 877 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Golden_years/2023/%E8%8A%B123-8_Y6WtVhz_O.jpg?updatedAt=1707380205900", w: 1051, h: 792 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Golden_years/2023/%E8%8A%B123-9_lMfz7bDGv.jpg?updatedAt=1707380211695", w: 4032, h: 3024 },
    ],
    legacy: "dramaTeachYouth.html#popup8",
  },
  {
    slug: "explore-keelung",
    category: "education",
    tags: ["戲劇教育"],
    years: [2022],
    title: "【探尋基隆樂遊戲】兒童創造營",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/Explore_Keelung/Explore_Keelung-10_lFPbk266P.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675338286528", w: 2048, h: 1346 },
    scheduleTitle: "演出歷程",
    schedule: `2022年
07/06-07/08 碇內國小
07/13-07/15 中和國小`,
    about: `以玩樂的方式讓小朋友親近戲劇、認識基隆在地文化及故事。
安排許多暖身團康、劇場遊戲，動腦的同時也考驗肢體的協調與反應力，並且發揮創造力及想像力。
有基隆「煤礦」主題RPG闖關遊戲，由劇團演員扮演角色關主，透過各關卡的模擬情境，了解礦工的工作環境、風險，以及礦工背後的故事。
最後有團隊合作成果發表，小朋友以「煤礦」相關元素為主題，發展出別具創意的故事。一起畫宣傳海報、想劇本、做道具、排練，最後在線上直播呈現。`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/Explore_Keelung/Explore_Keelung-1_WReTsnB4uf.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675338285610", w: 2048, h: 1542 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/Explore_Keelung/Explore_Keelung-2_VPEuwQVA2.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675338287067", w: 2048, h: 1536 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/Explore_Keelung/Explore_Keelung-3_kGpT_8tXpX.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675338287002", w: 2048, h: 1542 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/Explore_Keelung/Explore_Keelung-4_pofax24_L.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675338286544", w: 2048, h: 1542 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/Explore_Keelung/Explore_Keelung-5_SKkQhXmp1t.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675338287022", w: 2048, h: 1656 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/Explore_Keelung/Explore_Keelung-6_hHgbRrs-N.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675338285604", w: 2048, h: 1084 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/Explore_Keelung/Explore_Keelung-7_sPCGnXnNU.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675338285504", w: 2048, h: 1048 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/Explore_Keelung/Explore_Keelung-8_IeDHtXuA4.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675338285603", w: 2048, h: 1183 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/Explore_Keelung/Explore_Keelung-9_5bOfZXJAK.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675338285709", w: 2048, h: 1153 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/Explore_Keelung/Explore_Keelung-10_lFPbk266P.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675338286528", w: 2048, h: 1346 },
    ],
    legacy: "dramaTeachChild.html#popup2",
  },
  {
    slug: "entrusting-bank",
    category: "education",
    tags: ["走讀劇場", "社造活動"],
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
    tags: ["社造活動"],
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
  {
    slug: "klkuaiki",
    category: "education",
    tags: ["戲劇教育", "社造活動"],
    years: [2022],
    title: "怪奇工作坊",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/klkuaiki/klkuaiki_5_hICTjHeox.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675384942140", w: 2048, h: 1536 },
    scheduleTitle: "活動歷程",
    schedule: `2022年
04/02（二）10:00-11:30 武崙國中
06/09（四）13:15-15:15 百福國中
10/17（一）14:30-16:00 光隆家商
10/27（四）13:20-14:50 中正國小
12/10（六）14:00-17:00 基隆國門廣場`,
    about: "以怪奇舞台劇《咱的聲音》為主題，由編導品文帶著2位劇中演員與觀眾面對面，認識劇中角色及背後議題，並帶領觀眾發掘基隆在地議題，並發揮想像力創造全新怪奇。",
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/klkuaiki/klkuaiki_1_3rtjGU-Bx.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675384940457", w: 2048, h: 1119 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/klkuaiki/klkuaiki_2_829x19snlN.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675384942194", w: 2048, h: 1535 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/klkuaiki/klkuaiki_3_FM7q0vCvvk.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675384942607", w: 2048, h: 1228 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/klkuaiki/klkuaiki_4_e91rkXkjM.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675384942294", w: 2048, h: 1027 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/klkuaiki/klkuaiki_5_hICTjHeox.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675384942140", w: 2048, h: 1536 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/klkuaiki/klkuaiki_6_GfiyXKGyS.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675384942094", w: 2048, h: 1390 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/klkuaiki/klkuaiki_7_dSM0B9RSkJ.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675384943029", w: 2048, h: 1818 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/klkuaiki/klkuaiki_8_q97kblNsu.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675384942371", w: 2048, h: 1431 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/klkuaiki/klkuaiki_9_aDrCjhCYq.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675384941906", w: 1535, h: 2048 },
    ],
    legacy: "dramaTeachWorkshop.html#popup8",
  },
  {
    slug: "ju-ming",
    category: "education",
    tags: ["戲劇教育"],
    years: [2022],
    title: "戲想基隆-朱銘戲劇工作坊",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/_Ju_Ming/_Ju_Ming_4_fN3Vn6KsQ.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675384267954", w: 1112, h: 834 },
    scheduleTitle: "活動歷程",
    schedule: `2022年 陽明海洋文化藝術館前「玻璃貨櫃屋」
6/19（日）10:00-12:00`,
    about: "慾望劇團應朱銘美術館邀請，以城市博覽會特別展出美術館之《人間系列-紳士》雕塑作品為主題，帶領民眾打開感受力，探索雕塑背後更多的可能。透過暖身遊戲、想像力遊戲，讓大家一起做腦力激盪，然後仔細觀察雕塑的動作及型態，發揮創意進行即興戲劇演出。",
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/_Ju_Ming/_Ju_Ming_1_mqRNIotDJ.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675384269577", w: 1713, h: 1714 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/_Ju_Ming/_Ju_Ming_2_Tekl_9kKq.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675384268249", w: 1679, h: 1645 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/_Ju_Ming/_Ju_Ming_3_Lf_doCM1E.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675384269167", w: 2047, h: 1974 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/_Ju_Ming/_Ju_Ming_4_fN3Vn6KsQ.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675384267954", w: 1112, h: 834 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/_Ju_Ming/_Ju_Ming_5_sk2hdOlmn.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675384268808", w: 1495, h: 1619 },
    ],
    legacy: "dramaTeachWorkshop.html#popup7",
  },
  {
    slug: "five-senses",
    category: "education",
    tags: ["戲劇教育"],
    years: [2022],
    title: "五感玩遊藝術探索體驗-即興感官創作",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/Five_Senses/Five_Senses_9_O6NBUxUclZ.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675345844076", w: 1478, h: 1108 },
    scheduleTitle: "活動歷程",
    schedule: `2022年 基隆市社區大學校本部
7/2（六）13:00-16:00`,
    about: `以即興感官創作為主題，進行感官及身體的探索。透過音樂及各種道具刺激感官，開發肢體、放鬆腦袋、激發感受力及創造力。
最後到戶外進行探索、尋找素材，分組完成即興短劇創作。`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/Five_Senses/Five_Senses_1_GkRcGmICb.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675345843766", w: 1155, h: 872 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/Five_Senses/Five_Senses_2_aG_44OnBu5.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675345843148", w: 1224, h: 907 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/Five_Senses/Five_Senses_3_AGbJstgkz.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675345842337", w: 1201, h: 902 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/Five_Senses/Five_Senses_4_6ptpoZIZq.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675345843270", w: 1123, h: 885 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/Five_Senses/Five_Senses_5_Mwxts72YQC.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675345844234", w: 1464, h: 1098 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/Five_Senses/Five_Senses_6_Nudw_x134.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675345842870", w: 1218, h: 946 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/Five_Senses/Five_Senses_7_9DCIWPg7X.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675345843375", w: 1169, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/Five_Senses/Five_Senses_8_3r_rhc0Zk.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675345843442", w: 1309, h: 1011 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/Five_Senses/Five_Senses_9_O6NBUxUclZ.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675345844076", w: 1478, h: 1108 },
    ],
    legacy: "dramaTeachWorkshop.html#popup6",
  },
  {
    slug: "yuxin-entrusting-bank",
    category: "education",
    tags: ["戲劇教育"],
    years: [2022],
    title: "《雨信委託行》原創戲劇工作坊",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/Yuxin_Entrusting_Bank/Yuxin_Entrusting_Bank_6_16giKt__K.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675340652434", w: 1403, h: 863 },
    scheduleTitle: "活動歷程",
    schedule: `2022年 太平青鳥
6/5（日）13:00-16:00`,
    about: `以慾望經典作品《雨信委託行》為引，重溫委託行故事的同時也帶出更多基隆舊時光的故事。
編導品文帶大家讀劇本，找出劇中的時代線索、從繁複細膩的台詞中看古早濃厚的人情味。
也帶著大家讀劇，揣摩角色的心境，更能體會五〇到七〇年代的基隆氛圍。
最後大家分享自己帶來的老物件，交流彼此的故事。`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/Yuxin_Entrusting_Bank/Yuxin_Entrusting_Bank_1_q1VkrVyM8.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675340651685", w: 1029, h: 863 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/Yuxin_Entrusting_Bank/Yuxin_Entrusting_Bank_2_JvrFqmwLN.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675340651507", w: 1224, h: 967 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/Yuxin_Entrusting_Bank/Yuxin_Entrusting_Bank_3_2D5R2aWl8V.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675340651917", w: 1424, h: 1099 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/Yuxin_Entrusting_Bank/Yuxin_Entrusting_Bank_4_16iRp8y3_.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675340651773", w: 1419, h: 1064 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/Yuxin_Entrusting_Bank/Yuxin_Entrusting_Bank_5_XeGCwAX3n.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675340652311", w: 1180, h: 1107 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/Yuxin_Entrusting_Bank/Yuxin_Entrusting_Bank_6_16giKt__K.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675340652434", w: 1403, h: 863 },
    ],
    legacy: "dramaTeachWorkshop.html#popup5",
  },
  {
    slug: "2022-golden-years",
    category: "education",
    tags: ["戲劇教育"],
    years: [2022],
    title: "第22屆 花樣年華全國青少年戲劇節 陪伴團隊",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Golden_years/Golden_years-1_ocY0FVXkS.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675339871052", w: 1080, h: 825 },
    scheduleTitle: "活動歷程",
    schedule: `1月 月眉國小
開設2天戲劇體驗營
2~4月 文安里民活動中心
開設20堂系列課程及陪伴會議`,
    about: "慾望劇團擔任「第22屆花樣年華全國青少年戲劇節」基隆陪伴團隊，帶領參賽的高中生們，進行全方位的戲劇培訓，從肢體表演、舞台技術、劇本創作、燈光音樂執行、行政企劃等都有完整課程，並且開辦主題講座及探索課程，讓學生吸取戲劇相關領域前輩的經驗並學習探索自我感受。",
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Golden_years/Golden_years-1_ocY0FVXkS.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675339871052", w: 1080, h: 825 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Golden_years/Golden_years-2_kkmqbDmT30.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675339870889", w: 1080, h: 941 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Golden_years/Golden_years-3_7q53ZTgRxF.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675339871121", w: 1390, h: 996 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Golden_years/Golden_years-4_JxQK8i2Uz.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675339870809", w: 567, h: 734 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Golden_years/Golden_years-5_M45jWPAPQ.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675339870759", w: 773, h: 584 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Golden_years/Golden_years-6_BHL4tXk0Lx.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675339871475", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Golden_years/Golden_years-7_EpD1Yb_Z65.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675339871756", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Golden_years/Golden_years-8_YT3DGHlEcj.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675339871502", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/Golden_years/Golden_years-9_5VP6oHtTL.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675339870858", w: 1080, h: 815 },
    ],
    legacy: "dramaTeachYouth.html#popup7",
  },
  {
    slug: "marine-museum",
    category: "education",
    tags: ["戲劇教育"],
    years: [2021],
    title: "海科館戲劇體驗工作坊",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-cover/01_PCBgP2EgK.png", w: 295, h: 197 },
    scheduleTitle: "演出歷程",
    schedule: `2021年 國立海洋科技博物館
5/2 (日)9:00-16:00`,
    about: `由「國立海洋科技博物館」邀請舉辦的「戲劇體驗工作坊」，除了劇場遊戲、肢體伸展及聲音表現與口語表達練習，還讓大家走入博物館的展場，尋找各種海洋元素作為創作的靈感，然後分組討論共同創作成一個完整故事，並且實際排練演出。

主講者｜黃品文、游喻仁
助教｜吳盈蓁、林千苓`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/marine-museum/%E6%B5%B7%E7%A7%91%E9%A4%A81_sTsc-b0PJ.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/marine-museum/%E6%B5%B7%E7%A7%91%E9%A4%A82_i5Z7P5HJwP.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/marine-museum/%E6%B5%B7%E7%A7%91%E9%A4%A83_Ble7GDN8NM.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/marine-museum/%E6%B5%B7%E7%A7%91%E9%A4%A84_U24dLnlGo1IB.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/marine-museum/%E6%B5%B7%E7%A7%91%E9%A4%A85_Ofo72WHirx.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/marine-museum/%E6%B5%B7%E7%A7%91%E9%A4%A86_xuPWlueDb.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/marine-museum/%E6%B5%B7%E7%A7%91%E9%A4%A87_vkIsljqyvrvI.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/marine-museum/%E6%B5%B7%E7%A7%91%E9%A4%A88_T8k2b5_6EB1.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/marine-museum/%E6%B5%B7%E7%A7%91%E9%A4%A89_EZ6w1YPXvNu.jpg", w: 1478, h: 1108 },
    ],
    legacy: "dramaTeachWorkshop.html#popup1",
  },
  {
    slug: "five-game",
    category: "education",
    tags: ["戲劇教育"],
    years: [2021],
    title: "五感玩遊戲劇工作坊",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-cover/02_8oJ4je7aU.png", w: 295, h: 197 },
    scheduleTitle: "演出歷程",
    schedule: `2021年 陽明海洋文化藝術館
2/27(六)13:30-16:30`,
    about: `與「陽明海洋文化藝術館」及「無用學堂」合作舉辦的「五感玩遊戲劇工作坊」，以戲劇遊戲暖身、放鬆及伸展，然後透過刺激視覺、嗅覺、觸覺、聽覺，引導參與者運用想像力來創造情境。最後利用現場的花材為元素，分組將元素串聯，共同編造及創作呈現。

指導單位｜文化部
主辦單位｜基隆市政府
承辦單位｜基隆市文化局
執行單位｜慾望劇團

主講者｜黃品文
助教｜陳彥竹、盧柏昌`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/five-game/%E4%BA%94%E6%84%9F1_so-wQelMS9s.jpg", w: 2016, h: 1512 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/five-game/%E4%BA%94%E6%84%9F2_xQaYxHBre.jpg", w: 1969, h: 1477 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/five-game/%E4%BA%94%E6%84%9F3_ybvOmU533E.jpg", w: 2016, h: 1512 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/five-game/%E4%BA%94%E6%84%9F4_wNkIghBztJS.jpg", w: 2007, h: 1506 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/five-game/%E4%BA%94%E6%84%9F5_Wo7ldIcttYF.jpg", w: 1731, h: 1452 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/five-game/%E4%BA%94%E6%84%9F6_hT4uknAbj.jpg", w: 1939, h: 1454 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/five-game/%E4%BA%94%E6%84%9F7_vyEj8Vmb04hL.jpg", w: 1714, h: 1453 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/five-game/%E4%BA%94%E6%84%9F8_Eel9iL3mmGmh.jpg", w: 2016, h: 1512 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/five-game/%E4%BA%94%E6%84%9F9_O-bPMpI1ux.jpg", w: 1967, h: 1475 },
    ],
    legacy: "dramaTeachWorkshop.html#popup2",
  },
  {
    slug: "juming-museum",
    category: "education",
    tags: ["戲劇教育"],
    years: [2021],
    title: "朱銘美術館兒童導覽員訓練課程",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-cover/03_s1401D_Ys.png", w: 295, h: 197 },
    scheduleTitle: "演出歷程",
    schedule: `2021年 朱銘美術館
3/28 (日) 口語課程
7/18 (日) 肢體課程`,
    about: `由「朱銘美術館」邀請，替美術館的兒童導覽員進行訓練課程。一共兩堂，一堂口語訓練、一堂肢體訓練。在口語課程中，帶著小小導覽員透過咬筷子、唸台詞、練習情緒節奏關鍵字等方式，認識自己說話的聲音，最後還在課堂上舉辦一場商品發佈記者會，讓孩子們發揮想像力，輪流上台介紹不同的商品，其他人扮演記者提問。

主講者｜黃品文
助教｜鄭孟庭、黃鈺賢`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/juming-museum/%E6%9C%B1%E9%8A%981_bQqbZb1ig.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/juming-museum/%E6%9C%B1%E9%8A%982_dvUHGk9rXlW.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/juming-museum/%E6%9C%B1%E9%8A%983_vGtI4hbVY.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/juming-museum/%E6%9C%B1%E9%8A%984_tWt4xT7SE1nD.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/juming-museum/%E6%9C%B1%E9%8A%985_n-iaDniRS.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/juming-museum/%E6%9C%B1%E9%8A%986_JsZgD6soUr6.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/juming-museum/%E6%9C%B1%E9%8A%987_mUdHpD-NnH.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/juming-museum/%E6%9C%B1%E9%8A%988_48VV2YOBSND.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/juming-museum/%E6%9C%B1%E9%8A%989_w3mZJXU7faV_.jpg", w: 1478, h: 1108 },
    ],
    legacy: "dramaTeachWorkshop.html#popup3",
  },
  {
    slug: "origin",
    category: "education",
    tags: ["戲劇教育"],
    years: [2021],
    title: "原創戲劇工作坊",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-cover/04_xCg1MDT84.png", w: 295, h: 195 },
    scheduleTitle: "演出歷程",
    schedule: `2021/3/06 (六) 13:30-16:30
重溫雨信經典－《雨信委託行》
戲劇體驗工作坊

2021/3/13 (六) 13:30-16:30
回到紅花茶室－《鐵路邊的紅花》
戲劇體驗工作坊`,
    about: `慾望劇團長年深耕基隆，挖掘基隆在地故事，多次透過戲劇表演，讓大家重溫舊時基隆時光。廣受好評的大戲《雨信委託行》及《鐵路邊的紅花》，講述60年代基隆港全盛時期，基隆獨樹一格的委託行及紅燈區文化。讓人感受到大時代的繁華美好，也刻劃小人物生活的酸甜苦辣，演出後受到觀眾熱烈迴響。為讓觀眾在劇場外的地方也能夠感受到兩齣戲中所重現的時代氛圍及人物心聲，於是開設「原創戲劇體驗工作坊」，希望透過工作坊與參與者一起重溫舊戲、探索基隆更多樣貌，並一起創作新的故事。
由導演品文帶著大家回顧兩齣戲的經典畫面、音樂、台詞、道具舞台等；細細解析故事人物背景，然後帶大家讀劇甚至排戲，最後引導參與者創作新的內容並上台呈現。

主講者｜黃品文
助教｜鄭孟庭`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/origin/158813369_3778549382252652_5654979607402138914_n_ymHvszJaRK.jpg", w: 1477, h: 1106 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/origin/158951102_3778545775586346_4287499217506997327_n_NGjU992nuYev.jpg", w: 2048, h: 1206 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/origin/159035240_3778546902252900_4112090455107142658_n_mREecFx_s0q.jpg", w: 1468, h: 817 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/origin/159553722_3778546565586267_7479049467714800498_n_6VCtMqls3-.jpg", w: 1478, h: 910 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/origin/159712032_3778548735586050_5526110706407575428_n_3H4lkCJc47vL.jpg", w: 2048, h: 1039 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/origin/159769826_3778548485586075_4677549573799130698_n_N7f93Edez.jpg", w: 2048, h: 1141 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/origin/160172061_3778546058919651_6284157426631036285_n_skX8ozB0V_w.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/workshop/workshop-photo/origin/160576546_3778547315586192_8160632320157475320_n_xgXMvXvtpS.jpg", w: 2048, h: 1152 },
    ],
    legacy: "dramaTeachWorkshop.html#popup4",
  },
  {
    slug: "dream",
    category: "education",
    tags: ["戲劇教育", "舞台劇"],
    years: [2020],
    title: "慾望劇團與青少年共演《夢想》",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/dream/%E5%A4%A2%E6%83%B314_7unLwTKNlCh.jpg", w: 2048, h: 1152 },
    scheduleTitle: "演出歷程",
    schedule: `2020年 基隆文化中心島嶼實驗劇場
07/18（六）14:30/19:30
07/19（日）14:30`,
    about: `慾望劇團是深耕基隆的在地劇團，最初就是從高中時期開始接觸戲劇，進而成立劇團；因此現在每年都會帶著來自各地熱愛戲劇的青少年們一起做戲。無論是過去的《不存在俱樂部》、《新生命》，還是這次的「重返劇場」即將演出的《夢想》，這個每年限定組合總是有意想不到的發揮。本次演出用集體創作的方式呈現主題「夢想」！這群對夢想有不同解讀、不同經驗、擁有不同才能的熱血青年們，會在這次限定演出中發生什麼有趣的事呢？直接進劇場來確認吧！
關於夢想，你會想到什麼？每個人都該有夢想嗎？人真的會因夢想而偉大嗎？被工作壓得喘不過氣的上班族、在工地工作的阿伯、時常買刮刮樂的阿姨、為了自己未來迷惘的學生、等待網友的男孩…一個一個發生在日常的小故事，拼湊著屬於他們、我們的夢想。這樣平凡的我們，在夢想中，尋找獨特的人生。

導演｜陳奎碧
編劇｜黃品文、楊欣怡與團隊集體創作
舞台監督｜陳彥竹
燈光設計｜何采沂
音效設計｜翁百泠
舞台設計｜童凱威
服装設計｜劉采蓓
梳化設計｜駱萓
排練助理｜林顥原
小道具｜黃妍、潘宣志、童凱威
宣傳/前台負責｜彭沛瀅

演員｜林俊龍、林宜靜、林廷宇、林千苓、陳昱岑、陳羽廷、陳可濡、江宇婕、郭玟文、黃妍、潘宣志

逐夢導師｜黃品文
協力老師｜葉禹廷、陳妍伶
特別感謝｜余民誠 黃婕翎 協助製作`,
    videos: ["https://www.facebook.com/KLTDF/videos/1732182217034854/"],
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/dream/%E5%A4%A2%E6%83%B31_vl7sTKGK9R.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/dream/%E5%A4%A2%E6%83%B32_YbtznYICj.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/dream/%E5%A4%A2%E6%83%B33_3HY3lwx5G.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/dream/%E5%A4%A2%E6%83%B34_zYccFCRcrQ.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/dream/%E5%A4%A2%E6%83%B35_3VBuMC6JXf.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/dream/%E5%A4%A2%E6%83%B36_-8WAULQ-8h.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/dream/%E5%A4%A2%E6%83%B37_s8zif_aBAS.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/dream/%E5%A4%A2%E6%83%B38_tn4CpSMI6Y.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/dream/%E5%A4%A2%E6%83%B39_WlBZDIA2z.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/dream/%E5%A4%A2%E6%83%B310_5p5jEa2Qib.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/dream/%E5%A4%A2%E6%83%B311_hTg0ysNBK5.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/dream/%E5%A4%A2%E6%83%B312_Nw_lnL6lDu.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/dream/%E5%A4%A2%E6%83%B313_8FNj8NNMCU.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/dream/%E5%A4%A2%E6%83%B314_7unLwTKNlCh.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/dream/%E5%A4%A2%E6%83%B315_4Pxuocbxx2.jpg", w: 1706, h: 960 },
    ],
    legacy: "dramaTeachYouth.html#popup6",
  },
  {
    slug: "youth-2020",
    category: "education",
    tags: ["戲劇教育", "舞台劇"],
    years: [2020],
    title: "基隆青少年戲劇節",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-cover/2020_CJq9tPgai.jpg", w: 1448, h: 2048 },
    about: `參演團體
慾望劇團與青少年《夢想》
基隆女中這個戲劇社《Dream Catcher》
暖暖高中就是戲劇社《夢魘》
二信高中無法抗劇《MYSELF》
碇中劇團《幸福開關》`,
    videos: ["https://www.facebook.com/KLTDF/videos/557383941600678/"],
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2020/1_DzWFR-RtTnd0.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2020/2_cOW7RXW8HQCi.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2020/3_w9xzKlXhUYE9.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2020/4_c0GHLTNFscmm.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2020/5_N52MCyj9smsd.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2020/6_ZUGe2XvkBKm.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2020/7_T19fikuPjucN.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2020/8_NWfFuzyjAd0l.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2020/9_5AaYUoUWzWOV.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2020/10_iSwZwLLUY-95.jpg", w: 2048, h: 1152 },
    ],
    legacy: "dramaTeachYouth.html#popup1",
  },
  {
    slug: "youth-2019",
    category: "education",
    tags: ["戲劇教育", "舞台劇"],
    years: [2019],
    title: "基隆青少年戲劇節",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-cover/2019_qaB1nYRelt8U.jpg", w: 1161, h: 1692 },
    about: `由基隆市文化局主辦、慾望劇團陪伴，
集結了高中戲劇社參演的青劇節開跑了！

今年的主題是「#青春」，高中是最青春熱血的時期，
初談戀愛、結交朋友、參與社團活動，生活超級多采多姿！
但青春也有許多煩惱，究竟青少年們是怎麼看待青春的呢！？

今年七月，讓我們一起擠進小小的島嶼實驗劇場，
感受一下青少年的青春活力吧！

參演團體
慾望劇團與青少年《新生命》
二信高中無法抗劇《青春地圖》
基隆女中這個戲劇社《礙‧與愛
暖暖高中就是戲劇社《給愛情的青春》`,
    videos: ["https://www.facebook.com/KLTDF/videos/2877059438975872/"],
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2019/1_VswyE6OiIi5e.jpg", w: 1706, h: 960 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2019/2_XFv6cgco2ueH.jpg", w: 1706, h: 960 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2019/3_itWYzaRu0urb.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2019/4_-RPenGGJPEj.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2019/5_HX23PO6wxaUr.jpg", w: 960, h: 540 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2019/6_84v0DSWyD9_n.jpg", w: 960, h: 540 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2019/7_lKt5Bu-p2JsY.jpg", w: 1920, h: 1080 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2019/8_UEjJJs7172ex.jpg", w: 1920, h: 1080 },
    ],
    legacy: "dramaTeachYouth.html#popup2",
  },
  {
    slug: "youth-2018",
    category: "education",
    tags: ["戲劇教育", "舞台劇"],
    years: [2018],
    title: "基隆青少年戲劇節",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-cover/2018_wwjT1GEuls5X.jpg", w: 1241, h: 1754 },
    about: `今年的主題是「基隆的社會」，
由青少年們自己找尋關於基隆的社會故事、報導、事件、傳說等，並改編成戲劇作品；
在基隆長大生活的我們，是否曾經關心過這個社會？
是否留心過周遭發生的大小事件？
而青少年們又是如何看待這個社會的呢？

今年七月，讓我們一起擠進小小的島嶼實驗劇場，
看看青少年眼中的基隆，從戲劇看社會、也從社會看世界。

參演團體
基隆女中這個戲劇社《Cherish》
二信高中無法抗劇《角落悲歌》
暖暖高中就是戲劇社《愛情ㄟ娜娜》
基隆海事漂丿戲劇社《憶間餅舖》
慾望劇團與青劇節校友《不存在俱樂部》`,
    videos: ["https://www.facebook.com/KLTDF/videos/2005811529671920/"],
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2018/1__EMNhw1F4DNK.jpg", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2018/2_oI4MtSmo0fC2.jpg", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2018/3_DTCHu2jGuchX.jpg", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2018/4_bR3MglxvEI7T.jpg", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2018/5_jnYMzH0dGJbN.jpg", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2018/6_koz0fJTXqZ9K.jpg", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2018/7_YmLKCrDo-hUk.jpg", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2018/8_axWsmgK4NoYz.jpg", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2018/9_hDKM5xFdYve.jpg", w: 1086, h: 724 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2018/10_N3lYg3XR-6Dc.jpg", w: 1086, h: 724 },
    ],
    legacy: "dramaTeachYouth.html#popup3",
  },
  {
    slug: "youth-2017",
    category: "education",
    tags: ["戲劇教育", "舞台劇"],
    years: [2017],
    title: "基隆青少年戲劇節",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-cover/2017_SEEc7sxPurRD.jpg", w: 1443, h: 2048 },
    about: `由基隆市文化局主辦、慾望劇團執行，集結了基隆各高中戲劇社參演。

今年的戲劇主題是「基隆」，
是正港基隆的孩子們透過戲劇來訴說關於基隆的印象與故事，
空出你的時間吧！
讓我們一起擠進小小的島嶼實驗劇場，感受青少年的倔將與劇場獨有的溫暖吧！

參演團體
劇餐劇團《灰姑娘的姊姊們》
暖暖高中就是戲劇社《什麼撞礦？！》
二信高中無法抗劇《黑鳶》
基隆女中這個戲劇社《After the rain》
基隆海事漂丿戲劇社 X 基商驛站劇坊
＊合作限定《天空與海之間的距離》`,
    videos: ["https://www.facebook.com/KLTDF/videos/1851974458388962/"],
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2017/1_UP7DCuuwCtcf.jpg", w: 960, h: 638 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2017/2_1qb4IKcEzj3E.jpg", w: 960, h: 638 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2017/3_L5wAkTMJDAoW.jpg", w: 960, h: 720 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2017/4_7MYNg_romNZX.jpg", w: 960, h: 720 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2017/5_uzGyhuDF_IO.jpg", w: 960, h: 720 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2017/6_a_ubxxxPxOZ8.jpg", w: 960, h: 720 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2017/7_XFcfyQIkOgWK.jpg", w: 960, h: 720 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2017/8_my9V1gZdMn4q.jpg", w: 960, h: 720 },
    ],
    legacy: "dramaTeachYouth.html#popup4",
  },
  {
    slug: "youth-2016",
    category: "education",
    tags: ["戲劇教育", "舞台劇"],
    years: [2016],
    title: "基隆青少年戲劇節",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-cover/2016_gcR_O752HRj6.jpg", w: 1076, h: 1522 },
    about: `【2016基隆青少年戲劇節】即將於七月開跑囉～
由基隆市文化局主辦，在地慾望劇團執行，
帶著基隆在地的青少年們進軍島嶼實驗劇場進行為期三週的演出，更多活動資訊及學生製作秘辛請鎖定粉絲專頁～耶呼～

參演團體
暖暖高中就是戲劇社《時空的告白》
劇餐劇團《享戀APP》
暖暖國中就是戲劇社《Love Where Are You》
基隆商工驛站劇坊《喚回改變後的失去》
基隆女中這個戲劇社《Name》
貳作劇團《遺忘事件簿》`,
    videos: ["https://www.facebook.com/KLTDF/videos/1732182217034854/"],
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2016/1_1w61yn6X20gt.jpg", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2016/2_XMZ57bx70yRX.jpg", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2016/3_WY7oyzHoN-Ly.jpg", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2016/4_kjg6MujhHQ5y.jpg", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2016/5_PjoNjyH4NIRW.jpg", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2016/6_ZygFEf0IvnoJ.jpg", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2016/7_7D1jIrn-fKG.jpg", w: 2048, h: 1367 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/youth/youth-photo/youth-2016/8_MMDG7Oxgj2Qn.jpg", w: 2048, h: 1366 },
    ],
    legacy: "dramaTeachYouth.html#popup5",
  },
  {
    slug: "youwant-drama-camp",
    category: "education",
    tags: ["戲劇教育"],
    years: [],
    title: "YOU WANT 抓馬－兒童戲劇營",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/117892869_698493394341593_2211661574237750787_n_X24SdB25B.jpg", w: 1024, h: 768 },
    hero: { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/%E6%8A%93%E9%A6%ACLOGO_mINhqaS21S06.png", w: 642, h: 284 },
    about: `由基隆在地『慾望劇團』所經營的兒童戲劇營
＊透過遊戲激發孩子的無限超能力
＊基隆唯一在劇場舉辦的戲劇營隊
＊由專業劇團陪伴孩子體驗表演藝術
＊與其他孩子共同完成一個小小演出
好玩、有趣、歡樂！
培養孩子的創造力！
[粉絲專頁](https://www.facebook.com/youwantdrama)`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/105023526_661531064704493_4286803237879469018_n_JVBAEmWFeHsx.jpg", w: 1024, h: 768 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/117587041_698491571008442_180859541495518440_n_eWAJskhX8OB.jpg", w: 1024, h: 768 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/117669618_698494917674774_6079232989749102113_n_FyDc44uznES.jpg", w: 1024, h: 768 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/117706454_698491861008413_2078602781194580016_n_anfGDMITJ.jpg", w: 1024, h: 768 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/117758596_698492077675058_1001632571988711698_n_vOUJhbdXg0Cl.jpg", w: 1024, h: 768 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/117846723_698491991008400_7707692972363690415_n_Emtk9yKAhqTp.jpg", w: 1024, h: 768 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/117886670_698492987674967_2564527496674884354_n_nX0AS2Iry.jpg", w: 1024, h: 768 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/117892869_698493394341593_2211661574237750787_n_X24SdB25B.jpg", w: 1024, h: 768 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/117946092_698492727674993_6805649138861865823_n_Zj7SFjIxy0W.jpg", w: 1024, h: 768 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/117967494_698492921008307_56989840518446812_n_2WCqw_2hILs.jpg", w: 1024, h: 768 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/117973198_698491714341761_7233499013315638780_n_D0MWorJqEW.jpg", w: 1024, h: 768 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/118147122_698492021008397_7711940910525989734_n_V92qkVcj60PK.jpg", w: 1024, h: 768 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/118153705_698491651008434_3773943107737486857_n_da1SjblGiWx7.jpg", w: 1024, h: 768 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/118183543_698494801008119_8480927498357375210_n_Md3ZNu-yG.jpg", w: 1024, h: 768 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/118198203_698493017674964_2028244800477160157_n_cGyJtdTdR.jpg", w: 1024, h: 768 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/drama-teach/child/118229985_698492284341704_3222243766347659848_n_38k7lmW8iQ.jpg", w: 1024, h: 768 },
    ],
    legacy: "dramaTeachChild.html#popup1",
  },
];
