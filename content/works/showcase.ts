// 多元展演。2026-12-16 照劇團的 Excel 改成新分類（四大業務分類＋標籤），從舊站轉出的 8 個檔重組成 4 個。
// 之後新增、修改作品直接改這個檔案；分類、標籤的定義在 content/categories.ts。

import type { Work } from "@/lib/types";

// 陣列順序就是列表頁的排列順序：越新越前面
export const works: Work[] = [
  {
    slug: "yizhong",
    category: "showcase",
    tags: ["邀演合作", "走讀劇場"],
    years: [2026],
    title: "《再見義重町！》──基隆銀座買物帳",
    cover: { src: "/photos/yizhong/01.webp", w: 1600, h: 1070 },
    scheduleTitle: "活動歷程",
    schedule: `2026
10/11 (日) 10:00、14:00
走讀路線：
山焙基隆店→岸田吳福店→中正公園忠烈祠→港都巷→基隆塔→林商店`,
    about: `日治時期的義重町，曾是有著「基隆銀座」美譽的繁華商業街，街道兩旁點亮的鈴蘭燈，映照著港都的摩登風情與庶民生活。
慾望劇團攜手在地品牌山焙，推出全新走讀路線，結合文史導覽、定點戲劇、肢體表演與感官體驗，由狐狸、金雞、鈴蘭三個角色帶領觀眾穿梭於城市街巷。從昔日商家的繁華光景、石坂莊作的教育奉獻，到戰爭空襲與灣生離別，透過戲劇重現不同時代的街區風貌與人物故事，讓觀眾在行走之間拾起散落的歷史記憶，重新認識義重町的過去、現在與未來。

■製作名單

專案執行｜鄭孟庭
編導｜邱融
演員｜邱任庭、邵芷耘、高儀庭
排練助理/音效執行｜林漢予
文史導覽｜林鉉辰
主辦單位｜山焙基隆義二店`,
    photos: [
      { src: "/photos/yizhong/01.webp", w: 1600, h: 1070 },
      { src: "/photos/yizhong/02.webp", w: 1536, h: 2048 },
      { src: "/photos/yizhong/03.webp", w: 1592, h: 2048 },
      { src: "/photos/yizhong/04.webp", w: 1600, h: 1069 },
      { src: "/photos/yizhong/05.webp", w: 1600, h: 1471 },
      { src: "/photos/yizhong/06.webp", w: 1600, h: 1035 },
      { src: "/photos/yizhong/07.webp", w: 1600, h: 900 },
    ],
    // 2026-12-16 劇團 Excel「2026 作品新增與修改」新增
  },
  {
    slug: "keelung-400",
    category: "showcase",
    tags: ["舞台劇", "跨域合作"],
    years: [2026],
    title: "《鷄籠・基隆》世紀饗宴 《劇場盛宴》",
    cover: { src: "/photos/keelung-400/01.webp", w: 1365, h: 2048 },
    scheduleTitle: "演出歷程",
    schedule: `2026
09/18 (五) 基隆表演藝術中心 演藝廳`,
    about: `《鷄籠・基隆》世紀饗宴為紀念 1626 年基隆走入信史 400 年所策劃的跨界展演。其中 9/18《劇場盛宴》由團長黃品文擔綱編導，整合慾望劇團、風動歌劇團與潮響樂集三大基隆傑出演藝團隊，打造一齣融合現代戲劇、傳統歌仔戲與打擊樂的跨團共創作品。
本劇打破單向歌頌歷史的框架，以「藝術，可以是一道提問」為核心，從基隆人的日常記憶出發，一路回望大航海時代、漳泉械鬥、中元祭、港都繁華乃至近代城市的沒落。慾望將十年來對土地的深耕轉化為舞台敘事，引導觀眾在多元史觀中開啟對話，展現屬於海港演藝團隊的溫暖與韌性。

■製作名單

總製作群
編劇／總導演｜黃品文
共同導演｜許麗坤、李欣瑋
燈光設計｜周鴻凱
影像設計｜劉千鈺
音響工程｜媒仕樂音實業有限公司
舞台監督｜方淥芸
影像執行｜洪宗宏
技術協力｜葉禹廷、楊尹寧、林顥原
舞監助理｜魏廷羽
主要敘事演員：紀易延（風動歌劇團）、賴震澤、鄭孟庭（慾望劇團）

最終曲〈基隆進行式〉
作曲｜張丞雅
作詞｜黃品文

慾望劇團
導演｜黃品文
舞蹈編排｜羅盈蓁
台語指導｜許騎凱
日語指導｜林佳慧
群演/舞者：許騎凱、邵芷耘、林千苓、游邦弘、牛家軒、石阜

風動歌劇團
導演｜許麗坤
執行製作｜簡秀玲
樂團領導｜巫興昌
服裝｜吳蘹臻
梳化｜陳雪娥、曹碧霞
《1853老大公》〈械鬥〉編劇｜林玉如
泉漳腔指導｜林金城
《王魁負桂英》〈活捉〉編劇｜廖瓊枝
音樂設計｜劉文亮
演員｜許鳳敏、陳俐后、莊雪惠、曹碧霞、詹繡翠、吳蘹臻
樂　　師｜巫興昌、陳淑莉、劉志賢、袁秉智、王娥、朱文賓、劉素雲、吳柏諺、宋春美、廖素蘭、徐蕙芳、李芷楹、吳幸諭、辜士殷

潮響樂集
藝術總監｜李欣瑋
執行企劃｜李偉立
執行製作｜朱苡柔
音樂指導｜張簡雅紋
樂團行政｜陳心怡
行銷企劃｜陳志琳
樂手｜李欣瑋、朱苡柔、林廷諺、張簡雅紋、陳志琳、童懷萱、曾鈺庭`,
    photos: [
      { src: "/photos/keelung-400/01.webp", w: 1365, h: 2048 },
      { src: "/photos/keelung-400/02.webp", w: 1600, h: 1066 },
      { src: "/photos/keelung-400/03.webp", w: 1600, h: 1066 },
      { src: "/photos/keelung-400/04.webp", w: 1365, h: 2048 },
      { src: "/photos/keelung-400/05.webp", w: 1365, h: 2048 },
      { src: "/photos/keelung-400/06.webp", w: 1600, h: 1066 },
      { src: "/photos/keelung-400/07.webp", w: 1600, h: 1066 },
    ],
    // 2026-12-16 劇團 Excel「2026 作品新增與修改」新增
  },
  {
    slug: "daxi-festival",
    category: "showcase",
    tags: ["走讀劇場", "邀演合作"],
    years: [2024, 2025, 2026],
    title: "大溪大禧",
    cover: { src: "/photos/daxi-festival/01.webp", w: 1600, h: 1067 },
    scheduleTitle: "活動歷程",
    schedule: `2026
08/01 (六) -08/02 (日)
14:00-16:00 鬧響．午後大溪
走讀路線：六廿四故事館→普濟路→武德殿側廣場→登龍路→中和旅社→福仁宮→普濟堂
17:00-19:00 飽食．入夜大溪
走讀路線：普濟堂→草店尾小客廳→ 迷宮巷→福仁宮→和平老街→月眉古道→慈康陸橋→源古本舖

2025
06/28 (六)、06/29 (日) 鄉味劇場
走讀路線：普濟堂→福仁宮→草店尾→和平老街→月眉古道→和平老街→慈康陸橋
07/05 (六)、07/06 (日) 河港劇場
走讀路線：六廿四故事館→志清亭→新南老街→通議第→福仁宮→草店尾→鳳飛飛故居→普濟堂→哨船頭

2024
07/06 (六) 桃園市立大溪木藝生態博物館-志清亭
環境劇場《菜鳥來報到》

07/07(日) 大溪福仁宮
環境劇場《憨子弟毋免驚》`,
    about: `每到農曆六月廿四，桃園大溪的居民與社頭為關聖帝君祝壽，從夜練、備菜到上街遶境，迎接被稱為「大溪人的第二個過年」的慶典。桃園市立大溪木藝生態博物館以這項傳統為核心，推出「大溪大禧」。2024 至 2026 年，慾望劇團在廟埕、老街與巷弄間，透過居民共創、環境劇場與戲劇走讀，演出大溪人如何準備慶典，也把餐桌、河港和社頭裡的故事帶到觀眾面前。

【2026｜感官大溪．祭典時光三重奏】
活動打破單日遶境框架，以晨光、午後、入夜三條感官路線，帶領民眾走進大溪人的「第二個過年」。慾望劇團參與後兩條，午後〈鬧響．午後大溪〉以移動式環境劇場帶觀眾走進社頭與遶境現場；入夜〈飽食．入夜大溪〉沿途安排定點戲劇演出，最後走進源古本舖，在老宅餐桌上品嚐大溪的家常滋味。

✦ 製作名單
戲劇製作｜慾望劇團
編劇、導演｜黃品文
執行導演｜葉智凱
演出｜蔡育承、邵芷耘、賴邱義寶
幕後執行｜林漢予
協同主持｜莊馥瑋、謝銘謀
導覽設計｜沐育文化、施景耀、陳宥羽、楊蕙蓉
飲食講解｜陳靜宜、黃瑞真
在地導覽協力｜黃建義、簡秀雯、張書武、古正君、黃瑞真
社頭｜嘉天宮同義堂、哪德社
地方協力｜大房豆干、源古本舖、達文西瓜藝文館、桃園市大溪文化觀光產業發展協會

【2025｜慶典文化走讀】
慾望劇團走進大溪老城，把定點短戲放進兩條文史走讀路線。請客之道《鄉味劇場》從敬神的供品、木工師傅的點心一路講到慶典請客菜，走讀最後在餐桌上接著說故事。生財之道《河港劇場》從河階地形出發，沿路走過老街、通議第、廟宇與昔日河港，認識大漢溪如何形塑大溪的商貿與生活。

✦ 製作名單
導覽設計｜沐育文化、施景耀、陳宥羽、楊惠容
在地導覽協力｜簡秀雯、黃建義
戲劇製作團隊｜慾望劇團
編劇導演｜黃品文
導演助理｜葉智凱、陳彥竹
演出人員｜林澤宏、邵芷耘、蔡育承(鄉味劇場)、鄭孟庭、莊政衡、許騎凱(河港劇場)

【2024｜居民共創環境劇場】
慾望劇團透過居民工作坊，和大溪居民一起發想、排演兩齣環境劇場。《菜鳥來報到》跟著初來乍到的木博館館員，在一連串忙亂中發現居民珍惜的地方日常；《憨子弟毋免驚》則從阿凱臨時代父扛將軍的故事，看見社頭交棒時的猶豫與承擔。同年，劇團也協演文化劇場《關聖帝君住隔壁》，把不同角色籌備慶典的故事帶上普濟堂廟埕。

✦ 製作名單
導演｜黃品文
演員｜
《菜鳥來報到》
蔡邱麒、陳靜瑩、江宜霖、張語歡、邱忠裕、于聲國、林宜靜
《憨子弟毋免驚》
許黃海、劉灼琴、蔡邱麒、邱忠裕、張語歡、于聲國、游博凱`,
    photos: [
      { src: "/photos/daxi-festival/01.webp", w: 1600, h: 1067 },
      { src: "/photos/daxi-festival/02.webp", w: 1600, h: 1069 },
      { src: "/photos/daxi-festival/03.webp", w: 1600, h: 1069 },
      { src: "/photos/daxi-festival/04.webp", w: 1600, h: 1068 },
      { src: "/photos/daxi-festival/05.webp", w: 1600, h: 1200 },
      { src: "/photos/daxi-festival/06.webp", w: 1600, h: 1245 },
      { src: "/photos/daxi-festival/07.webp", w: 1600, h: 1067 },
      { src: "/photos/daxi-festival/08.webp", w: 1600, h: 1067 },
      { src: "/photos/daxi-festival/09.webp", w: 1600, h: 1069 },
      { src: "/photos/daxi-festival/10.webp", w: 1600, h: 1069 },
      { src: "/photos/daxi-festival/11.webp", w: 1600, h: 1069 },
      { src: "/photos/daxi-festival/12.webp", w: 1600, h: 1069 },
    ],
    // 2026-12-16 劇團 Excel「2026 作品新增與修改」新增
  },
  {
    slug: "golden-grandkid",
    category: "showcase",
    tags: ["走讀劇場", "邀演合作"],
    years: [2026],
    title: "基隆超展開｜金孫修煉手冊",
    cover: { src: "/photos/golden-grandkid/01.webp", w: 1600, h: 1067 },
    scheduleTitle: "活動歷程",
    schedule: `2026
07/19 (日)
上午場 10:00-12:30
下午場 15:00-17:30`,
    about: `慾望劇團、小獸書屋與八斗邀友善餐廳首度合作，在基隆市文化基地串聯計畫「基隆超展開」中帶來《金孫修煉手冊》。這條結合戲劇、走讀與飲食的七堵路線，從七堵鐵道紀念公園出發，邀請參與者當一天阿媽的金孫。
阿媽在舊車站說起七堵曾是煤礦與茶葉的轉運地。走到洗衫坑，鄰居們邊洗衫、洗菜，邊交換市場消息，捶衣聲和笑聲交織成一段演出。到了南興市場，金孫們接下阿媽交代的任務，帶著自己的容器到攤位採買，再回到鐵道紀念公園，一起享用市場小辦桌。
從聽阿媽講古，到幫她買菜、陪她吃飯，參與者循著阿媽的日常走進七堵，也在一頓飯的時間裡，重新認識七堵。

■製作名單

製作人、編劇｜黃品文
導演｜許騎凱
排演助理｜林漢予
音效執行｜蘇吉安
走讀導覽｜小獸書屋 陳立儀
無塑體驗設計｜八斗邀友善餐廳 戴秀真
演員｜邱融、鄭孟庭、游博凱`,
    photos: [
      { src: "/photos/golden-grandkid/01.webp", w: 1600, h: 1067 },
      { src: "/photos/golden-grandkid/02.webp", w: 1600, h: 1067 },
      { src: "/photos/golden-grandkid/03.webp", w: 1600, h: 1067 },
      { src: "/photos/golden-grandkid/04.webp", w: 1600, h: 1067 },
      { src: "/photos/golden-grandkid/05.webp", w: 1600, h: 1067 },
      { src: "/photos/golden-grandkid/06.webp", w: 1600, h: 1067 },
      { src: "/photos/golden-grandkid/07.webp", w: 1600, h: 1067 },
      { src: "/photos/golden-grandkid/08.webp", w: 1600, h: 1067 },
      { src: "/photos/golden-grandkid/09.webp", w: 1600, h: 1067 },
    ],
    // 2026-12-16 劇團 Excel「2026 作品新增與修改」新增
  },
  {
    slug: "big-truck",
    category: "showcase",
    tags: ["兒童劇", "邀演合作"],
    years: [2026],
    title: "《怪物的隱形斗篷：大車冒險王》",
    byline: "大車內輪差宣導短劇",
    cover: { src: "/photos/big-truck/01.webp", w: 1477, h: 1108 },
    scheduleTitle: "活動歷程",
    schedule: `2026
07/18 (六) 14:00-17:00`,
    about: `慾望劇團受邀參加「大型車輛視野盲點暨交通安全宣導公益活動」，演出互動短劇《怪物的隱形斗篷：大車冒險王》。

大卡車化身為鋼鐵怪物「卡司」，身上披著一件「隱形斗篷」。只要小冒走進斗篷的範圍，卡司就看不見他。從靠著車輪躲太陽，到站在路口等大車轉彎，安安邀請台下的小朋友比出圈或叉，判斷小冒的位置安不安全。演員用卡司的動作示範，大車轉彎時前輪和後輪走的路線不同，讓孩子認識視野盲區與內輪差。

活動也將一輛長達 13 公尺的大型貨車開進廣場。觀眾可以坐上駕駛座，親眼看看哪些位置容易被車身擋住，再透過內輪差遊戲與翻牌問答，把劇中的避險觀念帶回日常。

■製作名單

編導｜黃品文
演員｜田瑄瑄、游邦弘、陳瑋茜
工作人員｜蘇吉安`,
    photos: [
      { src: "/photos/big-truck/01.webp", w: 1477, h: 1108 },
      { src: "/photos/big-truck/02.webp", w: 1477, h: 1108 },
      { src: "/photos/big-truck/03.webp", w: 1477, h: 1108 },
      { src: "/photos/big-truck/04.webp", w: 1477, h: 1108 },
    ],
    // 2026-12-16 劇團 Excel「2026 作品新增與修改」新增
  },
  {
    slug: "signal-of-the-times",
    category: "showcase",
    tags: ["邀演合作"],
    years: [2026],
    title: "臺博館「時代的訊號：傳播技術與民主的攪動」特展開幕演出",
    cover: { src: "/photos/signal-of-the-times/01.webp", w: 1600, h: 1066 },
    scheduleTitle: "活動歷程",
    schedule: `2026
05/25 (一) 14:00-15:00 國立臺灣博物館鐵道部園區`,
    about: `慾望劇團受國立臺灣博物館邀請，為特展《時代的訊號：傳播技術與民主的攪動》帶來開幕演出。編導黃品文與編舞 Lora 首度合作，以台語對白、聲響與肢體編排，呈現不同年代的人如何讓自己的聲音被聽見。

演出從一場尋常的閒聊開始，當哨聲一次次響起，三位演員的交談逐漸變成耳語，最後歸於沉默。場景轉入基隆中學後山的山洞，三人用鐵筆在蠟紙上刻字、滾上油墨，將一張張《光明報》夾上繩索晾乾。演出以一台鐵筆蠟紙油印機，呈現禁聲年代裡，一份報紙如何被印出來。

當三位演員交疊成一頭摀住眼、耳、口的怪物，一聲手機提示音將場景拉回當代。從山洞裡秘密印製的報紙，到手機螢幕上不斷跳出的訊息，演出留下了一個提問：當人人都能發聲，我們還能在眾多聲音中聽見誰？

■製作名單

編導｜黃品文
演員｜邱任庭、鄭孟庭、劉家誠
編舞｜Lora`,
    videos: ["https://www.youtube.com/watch?v=mewtQOW7ONU"],
    photos: [
      { src: "/photos/signal-of-the-times/01.webp", w: 1600, h: 1066 },
      { src: "/photos/signal-of-the-times/02.webp", w: 1600, h: 1066 },
      { src: "/photos/signal-of-the-times/03.webp", w: 1600, h: 1066 },
      { src: "/photos/signal-of-the-times/04.webp", w: 1600, h: 1066 },
      { src: "/photos/signal-of-the-times/05.webp", w: 1600, h: 1066 },
      { src: "/photos/signal-of-the-times/06.webp", w: 1600, h: 1066 },
      { src: "/photos/signal-of-the-times/07.webp", w: 1600, h: 1066 },
    ],
    // 2026-12-16 劇團 Excel「2026 作品新增與修改」新增
  },
  {
    slug: "spring-breeze",
    category: "showcase",
    tags: ["邀演合作", "跨域合作"],
    years: [2026],
    title: "《春風的歌會》",
    cover: { src: "/photos/spring-breeze/01.webp", w: 1344, h: 896 },
    scheduleTitle: "活動歷程",
    schedule: `2026
04/19 (日) 國定古蹟蘆洲李宅`,
    about: `結合日本傳統「和歌披講」、臺灣南管絲竹樂音與百年古蹟建築的跨國夜間沉浸式展演。本團應邀參與演出規劃與表演指導，引導觀眾在褪去現代光害的靜謐黑夜中，僅憑微弱的傳統行燈引路，走入歷史場域。
透過日本和歌吟唱名家與臺灣傳統樂師的現場對話，詩歌與樂音在古宅院落中自然流淌。慾望從「身體感知」與「環境劇場」的視角切入，協助營造自由漫步、靜心聆聽的觀演節奏，讓參與者在微光與夜風中重拾對黑夜的敏銳度，體驗一場融合臺日傳統美學與當代空間詩意的感官饗宴。

■製作名單

披講｜世見明
噯子、簫、鴨母噠仔｜黄雅農
琵琶｜余檣檣
二胡｜巫允樂
表演指導｜黃品文
演員｜林子寧、鄭孟庭
黒子｜鮑沛蘭
燈組｜洪俊勛、王美婷、林漢予、馮少甄、謝芷芸、陳韋翰、蘇徹徹
典客｜鄭博仁、曾神惠、王峻俞、鮑沛蘭
平面攝影｜劉慶隆、許政淳
動態攝影｜莊榮華、邱文宗
顧問｜鄭惠中
服裝提供｜鄭惠中布衣文創工作室`,
    photos: [
      { src: "/photos/spring-breeze/01.webp", w: 1344, h: 896 },
      { src: "/photos/spring-breeze/02.webp", w: 1344, h: 896 },
      { src: "/photos/spring-breeze/03.webp", w: 1600, h: 1066 },
      { src: "/photos/spring-breeze/04.webp", w: 1344, h: 896 },
    ],
    // 2026-12-16 劇團 Excel「2026 作品新增與修改」新增
  },
  {
    slug: "bus-route-171",
    category: "showcase",
    tags: ["走讀劇場", "青銀共融"],
    years: [2025],
    title: "雞籠怪奇「走境171-巴士導覽劇場」",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Bus%20route%20171/DSC_3084_74U_DGtkp.JPG", w: 3000, h: 2000 },
    scheduleTitle: "活動歷程",
    schedule: `教育專場
08/27 (三) 台語場09:30、華語場14:00

售票場
08/30 (六) 華語場09:30、台語場14:00
08/31 (日) 華語場09:30、台語場14:00
09/06 (六) 華語場09:30、華語場14:00
09/07 (日) 華語場09:30、華語場14:00`,
    about: `鷄籠中元祭邁入 171 年，慾望劇團受雞籠怪奇團隊邀請，推出「走境 171 系列活動」。其中巴士導覽劇場結合「隨車導覽」與「戲劇互動」，打破傳統觀演界線，將流動的街景化為歷史舞台。
觀眾首先在集合處看見熟悉的街頭普度場景，隨後巴士穿越時空，重現當年漳泉械鬥的肅殺氛圍，在巴士的左右兩側叫囂與衝突，體驗族群對立的歷史傷痕。接著來到基隆主普壇演繹「主普壇大旅社」的鬼朋友異想，旅程最終停在望海巷，在海風中看著演員以肢體傳遞水燈意象。從喧鬧到沉靜，從對立到和解，這趟集體移動的記憶，是邀請大眾參與中元祭最誠摯的邀請函。

製作人/編導｜黃品文
執行製作｜游喻仁
幕後統籌｜葉智凱
服裝道具執行｜裴誼宸、盧詩澐
幕後人員｜鄭詩怡、王冠勲
導覽員｜滿歷璋、李奇鴻、許騎凱、游喻仁
青年演員｜曾神惠、余宥潔、林千苓、林冠辰、趙楷程
社區演員｜翟洛嫻、車雅惠、余庭萱、游博凱
劇場演員｜鄭孟庭、張家齊、田瑄瑄、沈柏岑、劉家誠`,
    videos: ["https://www.youtube.com/watch?v=8e_m90R8H4M"],
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Bus%20route%20171/IMG_6686%E6%8B%B7%E8%B2%9D_4XfBCxVfn.jpg", w: 5559, h: 3706 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Bus%20route%20171/IMG_6526%E6%8B%B7%E8%B2%9D_ZUEQJ0jUF.JPEG", w: 5791, h: 4000 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Bus%20route%20171/IMG_6595%E6%8B%B7%E8%B2%9D_FNZlx8_sM.JPEG", w: 5839, h: 3893 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Bus%20route%20171/IMG_6652%E6%8B%B7%E8%B2%9D_SPUzmcOkr.jpg", w: 5535, h: 3690 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Bus%20route%20171/DSC_2237_FviNJy5pOZ.JPG", w: 6000, h: 4000 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Bus%20route%20171/DSC_2399_r7WgaJq54.JPG", w: 6000, h: 4000 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Bus%20route%20171/PXL_20250823_024913829_mBqynMreM.jpg", w: 4032, h: 2268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Bus%20route%20171/DSC_2266_gBSR9eXZM3.JPG", w: 6000, h: 4000 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Bus%20route%20171/DSC_2928_B5_lljx4C.JPG", w: 3000, h: 2000 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Bus%20route%20171/DSC_0019_i71xbsQ_l1.JPG", w: 3000, h: 2000 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Bus%20route%20171/DSC_3084_74U_DGtkp.JPG", w: 3000, h: 2000 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Bus%20route%20171/DSC_0084_Wo0e3zUkG.JPG", w: 3000, h: 2000 },
    ],
    legacy: "activityAct.html#popup25",
  },
  {
    slug: "taipei-city",
    category: "showcase",
    tags: ["走讀劇場", "邀演合作"],
    years: [2025],
    title: "走讀劇場-尋找陳星聚：探索臺北城事的起點",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Taipei%20City/PXL_20251008_025139674_ylLtJzM0M8.jpg", w: 2048, h: 1269 },
    scheduleTitle: "活動歷程",
    schedule: `勇探城南線
10/01 (三) 10:45、14:45
10/04 (六) 10:45、14:45 (英語專場)

鬧熱城內線
10/08 (三) 10:45、14:45
10/11 (六) 10:45 (英語專場)、14:45`,
    about: `受「中華河洛暨開漳聖王文化研究會」邀請，二度推出以臺北建城歷史為核心的走讀劇場。聚焦於臺北城建城 141 週年的歷史脈絡，以及第四任臺北知府——陳星聚的生平故事。
將 1884 年的建城艱辛與歷史場景，透過三段戲劇演出在街巷中重現。讓觀眾在兩條不同主題的路線中，透過步行與觀演的交織體驗，重新認識這座城市的起源與空間記憶。

編導｜黃品文
執行製作｜葉智凱
演員｜鄭孟庭、邵芷耘、古竣丞、邱任庭
幕後執行｜王詠騰`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Taipei%20City/PXL_20251008_035744632_oe6SyTf-uy.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Taipei%20City/PXL_20251008_025040915_XYuyJFfNz.jpg", w: 2048, h: 1628 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Taipei%20City/PXL_20251008_025139674_ylLtJzM0M8.jpg", w: 2048, h: 1269 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Taipei%20City/CYS05989_HHcoSFRR9.jpg", w: 2048, h: 1615 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Taipei%20City/PXL_20251008_025311784_U9hNBOD_3.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Taipei%20City/PXL_20251008_035516632_iQb8fCdIa9.jpg", w: 2048, h: 1433 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Taipei%20City/CYS05676_UgraLFOMRF.jpg", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Taipei%20City/CYS05515_XBBxz2DFC.jpg", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Taipei%20City/CYS05682_u_BYxT78R.jpg", w: 2048, h: 1365 },
    ],
    legacy: "activityAct.html#popup24",
  },
  {
    slug: "rainy-city-love-song",
    category: "showcase",
    tags: ["舞台劇", "跨域合作", "台語作品", "邀演合作"],
    years: [2025],
    title: "《雨都戀曲》",
    byline: "ft. 台北市忘年藝坊國樂團",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Rainy%20City%20Love%20Song/20250629_152820_CtMYlj4mR1.jpg", w: 4000, h: 3000 },
    scheduleTitle: "活動歷程",
    schedule: `06/29 (六) 汐止多元音悅節 新北市立圖書館汐止大同分館演講廳
07/19 (六) 基隆表演藝術中心演藝廳`,
    about: `美國大兵駐台度假時期，基隆市區開了好多間B.A.R，在那個基隆港繁盛的年代，許多中南部的人北上基隆打拼，做碼頭工人幫忙搬貨。家境貧苦的酒女阿美因緣際會認識了碼頭工人武雄，兩人不知不覺產生了情愫，一切看似美好，卻不料阿美家中突發變故，因而無法忽視美國大兵John的追求。究竟阿美、武雄與John的結局會怎樣呢⋯⋯

製作人/樂團指揮｜張富雄
演出者｜忘年藝坊
戲劇編導｜黃品文
導演助理｜許騎凱、游博凱
劇團演員｜許騎凱、周家嘉、劉家誠、趙楷程`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Rainy%20City%20Love%20Song/20250629_153848_AT4o08bCH.jpg", w: 3298, h: 2474 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Rainy%20City%20Love%20Song/20250629_152345_JXvKN0HqEL.jpg", w: 4000, h: 3000 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Rainy%20City%20Love%20Song/20250629_152800_zUXUgDJ-g.jpg", w: 4000, h: 3000 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Rainy%20City%20Love%20Song/20250629_152354_kKy6CDL3jU.jpg", w: 4000, h: 3000 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Rainy%20City%20Love%20Song/20250629_154654_8FVPOsQhtU.jpg", w: 4000, h: 3000 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Rainy%20City%20Love%20Song/20250629_152411_D0wxqBlKr.jpg", w: 4000, h: 3000 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Rainy%20City%20Love%20Song/IMG_0489_qDjXogQ_i.JPG", w: 2364, h: 1773 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Rainy%20City%20Love%20Song/20250629_152820_CtMYlj4mR1.jpg", w: 4000, h: 3000 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Rainy%20City%20Love%20Song/20250629_152350_w5ieBtivL.jpg", w: 4000, h: 3000 },
    ],
    legacy: "activityAct.html#popup23",
  },
  {
    slug: "detective",
    category: "showcase",
    tags: ["走讀劇場", "邀演合作"],
    years: [2025],
    title: "「雞籠偵探團」走讀劇場",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/detective/PXL_20250503_063657967_XiVbhOhQJ.jpg", w: 2048, h: 1152 },
    scheduleTitle: "活動歷程",
    schedule: `2025年
04/26 (六) 10:00、14:00
05/03 (六) 10:00、14:00
05/10 (六) 10:00、14:00
05/17 (六) 10:00、14:00
11/08 (六) 10:00、13:00、15:30
11/09 (日) 10:00、13:00、15:30
走讀路線：基隆火車站南站出口→旭川河/三連棟→崁仔頂魚市→委託行街區`,
    about: `受「委託行街區」邀請製作，推出結合文史導覽、情境式演出與實境解謎的走讀劇場。由基隆火車站南站延伸至委託行街區，途經崁仔頂與旭川河，劇團將基隆特有的歷史---包括港邊美軍文化、旭川河的地景變遷、魚市場的競標文化及委託行的貿易秘辛等，轉化為互動式戲劇，帶領觀眾在解謎過程中閱讀城市。

編導｜黃品文
執行製作｜葉智凱
演員｜鄭孟庭、黃鈺賢、許騎凱、蔡育承
工作人員｜王詠騰`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/detective/IMG_9587.HEIC_n8dLtH-5d.jpg", w: 3904, h: 4173 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/detective/PXL_20250503_070821049_PVSp8mAJH.jpg", w: 3964, h: 2230 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/detective/PXL_20250503_070803804_WZfsoQ6Kb.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/detective/PXL_20250503_063657967_XiVbhOhQJ.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/detective/PXL_20250503_070619350_SCyCxMIPe.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/detective/PXL_20250503_065131389_9Ut2GPYcG.jpg", w: 2048, h: 1512 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/detective/PXL_20250503_070510365_TB7zOa2Mf.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/detective/PXL_20250503_060442037_umgySPDfO.jpg", w: 2048, h: 1152 },
    ],
    legacy: "activityAct.html#popup21",
  },
  {
    slug: "chen-xingju",
    category: "showcase",
    tags: ["走讀劇場", "邀演合作"],
    years: [2024],
    title: "走讀臺北城-「尋找陳星聚－探索1884臺北城事的起點」",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/chen_xingju/%E5%B0%81%E9%9D%A2_YrsgiHIJj.jpg?updatedAt=1737646806612", w: 6000, h: 4000 },
    scheduleTitle: "活動歷程",
    schedule: `2024年
11/15 (五) 10:00/14:00
11/17 (日) 10:00/14:00
11/20 (三) 10:00/14:00
11/23 (六) 09:30/14:00
走讀路線：北門→布政使司衙門→急公好義坊→大天后宮→省城隍廟`,
    about: `應中華河洛暨開漳聖王文化研究會邀請，慾望劇團與5位導覽員合作，一起完成了8場臺北城走讀活動。適逢臺北城建城140週年，慾望帶大家穿越時空回到建城之初，認識臺北建城的關鍵人物--陳星聚。
陳星聚是第四任臺北知府，也是首位對臺北城有實質建設的知府。他克服了臺北城建城之初的種種困難，包含在各方勢力鬥爭中尋找合適建城地點、改善城內原本不易建設的土質、籌措資金、配合清朝官員的風水建議改建等，處理上述難題的同時還遇上清法戰爭，一邊建城一邊補給前線，最終在1884年建成臺北城，陳星聚卻因積勞成疾，在隔年離世，他的故事也在這百年間被世人淡忘。
在劇中陳星聚沒有登場，但是他的付出卻無所不在，透過其他角色們的描述，慢慢拼湊出陳星聚的形象，一個勤奮做事勇於挑戰、不求名利不畏失敗、能夠聚攏人心的臺北城知府，在故事結尾活在大家心中。

編導｜黃品文
排助｜張志榮
幕後｜葉智凱、方逸文
演員｜鄭孟庭、吳亦展、古竣丞、邵芷耘`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/chen_xingju/CYS01876_hqyQLMruv.jpg?updatedAt=1737646807057", w: 6000, h: 4000 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/chen_xingju/CYS03247_qsyZxnXu0.jpg?updatedAt=1737646807011", w: 6000, h: 4000 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/chen_xingju/CYS02873_x9bRnIBJ_.jpg?updatedAt=1737646806873", w: 6000, h: 4000 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/chen_xingju/CYS01869_M548g1xJY.jpg?updatedAt=1737646806700", w: 6000, h: 4000 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/chen_xingju/CYS03908_6_dqY_ZtC.jpg?updatedAt=1737646806550", w: 6000, h: 4000 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/chen_xingju/CYS01647_rpo2NKRdA.jpg?updatedAt=1737646806184", w: 6000, h: 4000 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/chen_xingju/CYS02877_OIVDdaY0P.jpg?updatedAt=1737646805748", w: 6000, h: 4000 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/chen_xingju/CYS03346_5r3sMsLgm.jpg?updatedAt=1737646803931", w: 6000, h: 4000 },
    ],
    legacy: "activityAct.html#popup20",
  },
  {
    slug: "inspirational-small-theater",
    category: "showcase",
    tags: ["邀演合作"],
    years: [2024],
    title: "創意書市 靈感具現小劇場：《誰來基隆》、《雙城圖簿》",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/inspirational_small_theater/%E5%B0%81%E9%9D%A2jpg_G7TKZAmHwl.jpg?updatedAt=1737622134027", w: 4000, h: 2667 },
    scheduleTitle: "活動歷程",
    schedule: `2024年
10/19 (六) 陽明海洋文化藝術館廣場`,
    about: `由小獸書屋主辦邀演，選定《誰來基隆》系列繪本及《雙城圖簿》，以戲劇生動呈現書中精彩片段，加深文字感染力，開啟閱讀的各種可能性。

編導｜黃品文
演員｜葉智凱、林千苓、陳韻雯`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/inspirational_small_theater/20241019-DSC_1059-%E5%B7%B2%E5%A2%9E%E5%BC%B7-%E9%9B%9C%E8%A8%8A%E6%B8%9B%E5%B0%91_7pGn9fmbOt.jpg?updatedAt=1737622134344", w: 4000, h: 2667 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/inspirational_small_theater/20241019-DSC_1088-%E5%B7%B2%E5%A2%9E%E5%BC%B7-%E9%9B%9C%E8%A8%8A%E6%B8%9B%E5%B0%91_--VRP-9PO.jpg?updatedAt=1737622134337", w: 2667, h: 4000 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/inspirational_small_theater/20241019-DSC_0261-%E5%B7%B2%E5%A2%9E%E5%BC%B7-%E9%9B%9C%E8%A8%8A%E6%B8%9B%E5%B0%91_DNT18huGTZ.jpg?updatedAt=1737622134223", w: 4000, h: 2664 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/inspirational_small_theater/20241019-DSC_1155-%E5%B7%B2%E5%A2%9E%E5%BC%B7-%E9%9B%9C%E8%A8%8A%E6%B8%9B%E5%B0%91_Nl3gIgDIQ.jpg?updatedAt=1737622134092", w: 4000, h: 2418 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/inspirational_small_theater/20241019-DSC_1084-%E5%B7%B2%E5%A2%9E%E5%BC%B7-%E9%9B%9C%E8%A8%8A%E6%B8%9B%E5%B0%91_F5YKbFGaF.jpg?updatedAt=1737622134020", w: 4000, h: 2667 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/inspirational_small_theater/20241019-DSC_1185-%E5%B7%B2%E5%A2%9E%E5%BC%B7-%E9%9B%9C%E8%A8%8A%E6%B8%9B%E5%B0%91_p9vDYP8p2.jpg?updatedAt=1737622133927", w: 4000, h: 2667 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/inspirational_small_theater/20241019-DSC_1188-%E5%B7%B2%E5%A2%9E%E5%BC%B7-%E9%9B%9C%E8%A8%8A%E6%B8%9B%E5%B0%91_WDaWy3xfQ.jpg?updatedAt=1737622133953", w: 4000, h: 2667 },
    ],
    legacy: "activityAct.html#popup19",
  },
  {
    slug: "west-bank",
    category: "showcase",
    tags: ["邀演合作"],
    years: [2024],
    title: "基隆築港文化路徑再生計畫-認識西岸，走走就有「戲」",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/west_bank/%E5%B0%81%E9%9D%A2_b4-5LacVC.jpg?updatedAt=1737620633937", w: 3547, h: 2960 },
    scheduleTitle: "活動歷程",
    schedule: `2024年
10/20 (日)14:00-17:00
神秘角色定點演出
地點：高遠新村山腰涼亭／山腰防空洞／籃球場／高遠亭／聖安宮`,
    about: `由雞籠卡米諾主辦邀演。「碼頭」是基隆西岸早期產業發展的主題，也是高遠新村居民生活重心，五位演員化身為西岸在地居民，向路過觀眾分享西岸生活記憶，同時準備多個互動遊戲進行交流。

編導｜黃品文
演員｜葉智凱、林千苓、蔡育承、郭宸瑋、黃秋容`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/west_bank/IMG_6718_51jqJ5dgHU.jpg?updatedAt=1737620634319", w: 4730, h: 4268 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/west_bank/IMG_6744_Vf3XoDHMi.jpg?updatedAt=1737620634270", w: 4032, h: 3024 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/west_bank/IMG20241020140835_Uz6gw_GaVv.jpg?updatedAt=1737620634212", w: 4088, h: 3066 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/west_bank/%E5%B0%81%E9%9D%A2%20(1)_279gwn2DT.jpg?updatedAt=1737620634025", w: 3679, h: 3072 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/west_bank/IMG20241020162951_HZqC4jQII.jpg?updatedAt=1737620634009", w: 4096, h: 3072 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/west_bank/IMG20241020160419_C1ikUgyqW.jpg?updatedAt=1737620633665", w: 3415, h: 2629 },
    ],
    legacy: "activityAct.html#popup18",
  },
  {
    slug: "national-monuments-day",
    category: "showcase",
    tags: ["走讀劇場", "邀演合作"],
    years: [2024],
    title: "全國古蹟日 導覽×戲劇走讀",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/national_monuments_day/%E5%B0%81%E9%9D%A2_TOjJ_ZaIC.jpg?updatedAt=1737602616570", w: 4032, h: 3024 },
    scheduleTitle: "活動歷程",
    schedule: `2024年
9/14 (六)
10:30-11:30
13:30-14:30
15:00-16:00`,
    about: `由雞籠卡米諾主辦邀演，響應「全國古蹟日」系列活動，在白米甕炮台週邊進行專業導覽解說，導覽中穿插戲劇，演出西岸碼頭工人及太白莊社區的生活回憶，讓導覽更加深刻。

編導｜黃品文
演員｜郭宸瑋、蔡育承、林千苓、葉巧雯`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/national_monuments_day/IMG_0304_3Vr7ZBnWI.jpg?updatedAt=1737602618183", w: 4032, h: 3024 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/national_monuments_day/IMG_0438_mqK_swA0F.jpg?updatedAt=1737602618220", w: 3705, h: 3024 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/national_monuments_day/IMG_0155_nnTYEDavX.jpg?updatedAt=1737602618072", w: 3345, h: 3024 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/national_monuments_day/IMG_0199_oJletwpC3T.jpg?updatedAt=1737602618065", w: 3856, h: 3024 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/national_monuments_day/IMG_0242_wVMLDI1ej.jpg?updatedAt=1737602617789", w: 3848, h: 3024 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/national_monuments_day/%E5%B0%81%E9%9D%A2%20(1)_3V5aNVE1r.jpg?updatedAt=1737602616966", w: 4032, h: 3024 },
    ],
    legacy: "activityAct.html#popup17",
  },
  {
    slug: "ghost-friend",
    category: "showcase",
    tags: ["跨域合作", "戲劇教育"],
    years: [2024],
    title: "雞籠怪奇「鬼朋友度中元」親子特展",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/ghost_friend/%E5%B0%81%E9%9D%A2_kb1Dj0e8tt.jpg?updatedAt=1737601552908", w: 2364, h: 1774 },
    scheduleTitle: "活動歷程",
    schedule: `2024年
8/8-8/29 基隆美術館 M01 展場`,
    about: `慾望劇團是雞籠怪奇團隊的一員，2024雞籠怪奇舉辦了一場有互動、有知識、親子適宜的展覽——「鬼朋友度中元」，用小朋友也能理解的口吻，訴說中元祭的故事，以完整的農曆七月祭儀活動，搭配淺顯易懂的介紹與活潑的互動裝置，邀請大家一起玩一趟「鷄籠中元祭」。透過認識中元祭的由來，傳達包容萬物的憐憫善意，展現傳統文化的傳承美好。

★展覽亮點
有點仔細：十五項祭儀介紹，讓你體驗鷄籠中元祭的各種傳統儀式與活動。
有點貼近：近距離觀賞精美的水燈頭，感受手工藝的精湛。
有點迷你：看桌米雕共創，由謝源張老師帶領小學生製作縮小版的創意米雕裝置展。
有點巧思：展區設有多樣互動裝置，邊玩邊學，超有趣！

★展覽期間的「親子共學」中元祭主題活動
1. 讀繪本 × 玩遊戲：帶小朋友閱讀繪本，認識家鄉，透過遊戲了解中元祭。
2. 桌遊體驗「鬥陣度中元」：玩桌遊，了解鷄籠中元祭的起源。
3. 鬼朋友度中元-導覽×戲劇活動：導覽加戲劇演出，帶你認識鷄籠中元祭，與鬼朋友一起過中元。
4. 電影欣賞《魔法阿媽》：看豆豆因爸爸出車禍，搬到基隆和阿媽一起度過一個魔幻假期的故事。

製作名單
雞籠怪奇團隊`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/ghost_friend/LINE_ALBUM_2024.8.17%20%E5%B0%8E%E8%A6%BD_240918_1_LsiXmmrXB.jpg?updatedAt=1737601552873", w: 2364, h: 1774 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/ghost_friend/LINE_ALBUM_2024.8.17%20%E5%B0%8E%E8%A6%BD_240918_3_Au4E5hmE-.jpg?updatedAt=1737601552857", w: 2364, h: 1774 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/ghost_friend/LINE_ALBUM_2024.8.17%20%E5%B0%8E%E8%A6%BD_240821_3_BBuPEABts7.jpg?updatedAt=1737601552573", w: 2364, h: 1774 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/ghost_friend/LINE_ALBUM_2024811%20%E6%88%B2%E5%8A%87%E5%B0%8E%E8%A6%BD%201_240918_3_gHUBM41us.jpg?updatedAt=1737601552451", w: 1477, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/ghost_friend/PXL_20240817_071523845_MSnBLGCCfG.jpg?updatedAt=1737601552919", w: 2268, h: 4032 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/ghost_friend/1130807%20%E9%AC%BC%E6%9C%8B%E5%8F%8B%E5%BA%A6%E4%B8%AD%E5%85%83-52_7AMYZ5NEWU.jpg?updatedAt=1737601552868", w: 4200, h: 2800 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/ghost_friend/20240807%20-%20%E9%AC%BC%E6%9C%8B%E5%8F%8B%E5%BA%A6%E4%B8%AD%E5%85%83-191%20_tPrOp_eQ4W.jpg?updatedAt=1737601552666", w: 1800, h: 1200 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/ghost_friend/20240807%20-%20%E9%AC%BC%E6%9C%8B%E5%8F%8B%E5%BA%A6%E4%B8%AD%E5%85%83-230%20_DbwTdvcVl.jpg?updatedAt=1737601552526", w: 1800, h: 1199 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/ghost_friend/20240807%20-%20%E9%AC%BC%E6%9C%8B%E5%8F%8B%E5%BA%A6%E4%B8%AD%E5%85%83-259%20_cY0HGuv4x.jpg?updatedAt=1737601552434", w: 1800, h: 1200 },
    ],
    legacy: "activityAct.html#popup16",
  },
  {
    slug: "beiguan",
    category: "showcase",
    tags: ["邀演合作"],
    years: [2023],
    title: "【北管亂彈狀元趴】",
    byline: "ft.中華民國傳統民俗文化協會",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Beiguan/%E7%8B%80%E5%85%83%E8%B6%B4-4_xX1B1BDGY.jpg?updatedAt=1707489155822", w: 2048, h: 1536 },
    scheduleTitle: "活動歷程",
    schedule: `2023年
基隆王子大飯店
11/05（日）17:40-21:00`,
    about: "由中華民國傳統民俗文化協會主辦的「北管亂彈狀元趴」，慾望的演員們演出謝府老爺少爺丫鬟們，與賓客一起慶祝謝府出狀元郎啦！各桌賓客輪流送上祝賀詞，一邊吃辦桌好菜，一邊欣賞謝老爺大手筆準備的北管戲曲《思將》，體驗好看好吃又有趣的狀元趴。",
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Beiguan/%E7%8B%80%E5%85%83%E8%B6%B4-1_Q4tRCN-AT.jpg?updatedAt=1707489155934", w: 2048, h: 1536 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Beiguan/%E7%8B%80%E5%85%83%E8%B6%B4-2_ebrhclyt9.jpg?updatedAt=1707489155815", w: 2048, h: 1536 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Beiguan/%E7%8B%80%E5%85%83%E8%B6%B4-3_qjOruG9Syn.jpg?updatedAt=1707489156059", w: 2048, h: 1574 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Beiguan/%E7%8B%80%E5%85%83%E8%B6%B4-4_xX1B1BDGY.jpg?updatedAt=1707489155822", w: 2048, h: 1536 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Beiguan/%E7%8B%80%E5%85%83%E8%B6%B4-5_DokdbVZ2t.jpg?updatedAt=1707489156075", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/Beiguan/%E7%8B%80%E5%85%83%E8%B6%B4-6_waDhnkU_C.jpg?updatedAt=1707489156284", w: 1477, h: 1108 },
    ],
    legacy: "activityAct.html#popup14",
  },
  {
    slug: "monuments-day",
    category: "showcase",
    tags: ["邀演合作"],
    years: [2023],
    title: "全國古蹟日 西岸角色扮演",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/monuments_day/%E8%A5%BF%E5%B2%B8%E8%A7%92%E8%89%B2%E6%89%AE%E6%BC%94-7_r99PWHsJZ.jpg?updatedAt=1707485629506", w: 3264, h: 2448 },
    scheduleTitle: "活動歷程",
    schedule: `2023年
09/16 (六) 10:00-17:00
神秘角色定點演出
地點：建港紀念碑／高遠新村籃球場／太白莊公車站／太白社區取水井／仙洞國小
18:00 夜間活動開場演出
地點：⽩米甕砲台遊客服務中⼼外廣場`,
    about: `由雞籠卡米諾主辦邀演，搭配全國古蹟日的活動，展現基隆西岸早期居住著許多碼頭工人，基隆港得以成為重要的國際商港，仰賴著西岸碼頭工人辛勤工作，以及其他西岸舊時記憶，麵店老闆娘、太白莊挑水井、報飯館、仙洞黑色沙灘⋯⋯等，透過西岸各處的角色扮演，讓民眾一窺早期西岸的生活樣貌。

編導：黃品文
執行製作：裴誼宸
演員：黃秋容、郭宸瑋、周家嘉、蔡育承、林千苓`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/monuments_day/%E8%A5%BF%E5%B2%B8%E8%A7%92%E8%89%B2%E6%89%AE%E6%BC%94-1_urWf5eQrJ.jpg?updatedAt=1707485637300", w: 4096, h: 3072 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/monuments_day/%E8%A5%BF%E5%B2%B8%E8%A7%92%E8%89%B2%E6%89%AE%E6%BC%94-2_jli4LqQM7.JPG?updatedAt=1707485632972", w: 4032, h: 3024 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/monuments_day/%E8%A5%BF%E5%B2%B8%E8%A7%92%E8%89%B2%E6%89%AE%E6%BC%94-3_qq8elhGEY.jpg?updatedAt=1707485633531", w: 4096, h: 3072 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/monuments_day/%E8%A5%BF%E5%B2%B8%E8%A7%92%E8%89%B2%E6%89%AE%E6%BC%94-4_dyL-AlwS_.jpg?updatedAt=1707485636776", w: 4096, h: 3072 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/monuments_day/%E8%A5%BF%E5%B2%B8%E8%A7%92%E8%89%B2%E6%89%AE%E6%BC%94-5_43NfXPPbR.jpg?updatedAt=1707485637393", w: 4096, h: 3072 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/monuments_day/%E8%A5%BF%E5%B2%B8%E8%A7%92%E8%89%B2%E6%89%AE%E6%BC%94-6_bJIJ5ClEF.jpg?updatedAt=1707485637043", w: 4096, h: 3072 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/monuments_day/%E8%A5%BF%E5%B2%B8%E8%A7%92%E8%89%B2%E6%89%AE%E6%BC%94-7_r99PWHsJZ.jpg?updatedAt=1707485629506", w: 3264, h: 2448 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/monuments_day/%E8%A5%BF%E5%B2%B8%E8%A7%92%E8%89%B2%E6%89%AE%E6%BC%94-8_iNgB13DeD.JPG?updatedAt=1707485632996", w: 4032, h: 3024 },
    ],
    legacy: "activityAct.html#popup13",
  },
  {
    slug: "squid-festival",
    category: "showcase",
    tags: ["邀演合作"],
    years: [2023],
    title: "基隆鎖管季 Chill 海海主題日",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/lockdown_season/%E9%8E%96%E7%AE%A1%E5%AD%A3-6_8mpoxogBsz.jpg?updatedAt=1707484924242", w: 1477, h: 1108 },
    scheduleTitle: "活動歷程",
    schedule: `2023年
08/19 (六) 八斗子碧砂漁港`,
    about: `慾望劇團為基隆鎖管季的 Chill 海海主題日帶來開場演出，以八斗子漁村故事為主題，搬漁獲、曬漁網、補魚網、焚寄網的由來、迎新船、海女採石花菜、海菜、貝類、魚蝦等，劇情樸實卻充滿漁村濃厚人情味，穿插輕鬆的搞笑橋段及吸睛的舞蹈動作，將漁村日常呈現在大家面前。

編導：黃品文
演員：黃鈺賢、陳巧蓁、周家嘉、呂岱樺、林千苓、蔡育承、林誠緯、潘詩喬`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/lockdown_season/%E9%8E%96%E7%AE%A1%E5%AD%A3-1_qSQUqL9CF.jpg?updatedAt=1707484924246", w: 1477, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/lockdown_season/%E9%8E%96%E7%AE%A1%E5%AD%A3-2_qSodZObje.jpg?updatedAt=1707484924149", w: 1477, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/lockdown_season/%E9%8E%96%E7%AE%A1%E5%AD%A3-3_i_yBDp5Ew.jpg?updatedAt=1707484924217", w: 1477, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/lockdown_season/%E9%8E%96%E7%AE%A1%E5%AD%A3-4_eJmNvJTMg.jpg?updatedAt=1707484924279", w: 1477, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/lockdown_season/%E9%8E%96%E7%AE%A1%E5%AD%A3-5_ZQmMWkIpZ.jpg?updatedAt=1707484924144", w: 1477, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/lockdown_season/%E9%8E%96%E7%AE%A1%E5%AD%A3-6_8mpoxogBsz.jpg?updatedAt=1707484924242", w: 1477, h: 1108 },
    ],
    legacy: "activityAct.html#popup12",
  },
  {
    slug: "dragon-tiger-general",
    category: "showcase",
    tags: ["邀演合作"],
    years: [2022],
    title: "【龍虎將軍壽宴】",
    byline: "ft.中華民國傳統民俗文化協會",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/general/general_10_Mg45Yi6oXI.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675387182798", w: 2048, h: 1070 },
    scheduleTitle: "演出歷程",
    schedule: `2022 基隆主普壇
10/23（日）17:30-20:30`,
    about: `由中華民國傳統民俗文化協會主辦的「龍虎將軍壽宴子弟戲」，慾望的演員們化身為「主普壇茶樓」的店小二，為龍虎將軍獻上開場表演，並帶領參與壽宴的民眾製作將獻給將軍的生辰賀禮，並送上祝壽詞。
店小二們與觀眾的即興互動，炒熱氣氛也讓觀眾融入情境。`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/general/general_1_NkXV7TD2SZ.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675387182944", w: 2048, h: 986 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/general/general_2_LqvTCTR0b.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675387182769", w: 2048, h: 1354 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/general/general_3_HLHTwtkNS.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675387182662", w: 2048, h: 1475 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/general/general_4_TWh7IzKKa.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675387182777", w: 2048, h: 1422 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/general/general_5_FgE-eyP-g.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675387182554", w: 2048, h: 1415 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/general/general_6_EmmEP51oT-.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675387182808", w: 2048, h: 1411 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/general/general_7_z05zaX2joz.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675387182871", w: 2048, h: 1160 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/general/general_8_4rt6ZntRC.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675387182968", w: 2048, h: 1370 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/general/general_9_jDffcTUApY.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675387182842", w: 2048, h: 1230 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/general/general_10_Mg45Yi6oXI.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675387182798", w: 2048, h: 1070 },
    ],
    legacy: "activityAct.html#popup11",
  },
  {
    slug: "fishing-story",
    category: "showcase",
    tags: ["邀演合作"],
    years: [2022],
    title: "《漁🐟的小故事》",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/_fishing_story/_fishing_story_4_bApk1MY5G.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675386276218", w: 1247, h: 997 },
    scheduleTitle: "演出歷程",
    schedule: `2022年 海科館遺址廣場
6/19（日）17:30-18:00`,
    about: "慾望劇團與海科館合作，先舉辦工作坊蒐集民眾心中的漁村印象，編寫創作成劇本《漁🐟的小故事》，講述女孩小莫的漁村生活，有天來了一位都市男孩小船，在漁村與漁民長輩們緊密成長後，來到都市工作卻念念不忘漁村的故事。透過戲劇及歌舞，詮釋忙碌的漁村生活---有歡笑、有煩惱，還有更多的人情味，重現八斗子漁村樣貌。",
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/_fishing_story/_fishing_story_1_2JSE4j9-T.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675386276855", w: 939, h: 780 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/_fishing_story/_fishing_story_2_OCMjZRLSZ.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675386275683", w: 792, h: 580 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/_fishing_story/_fishing_story_3_DBg6sTF5O.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675386276917", w: 1280, h: 960 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/_fishing_story/_fishing_story_4_bApk1MY5G.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675386276218", w: 1247, h: 997 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/_fishing_story/_fishing_story_5_8Z6lMhT6U.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675386276693", w: 896, h: 774 },
    ],
    legacy: "activityAct.html#popup10",
  },
  {
    slug: "walk-badou",
    category: "showcase",
    tags: ["走讀劇場"],
    years: [2022],
    kicker: "走讀路徑",
    title: "【女巫之鄉八斗子：煙霧中的漁村與礦村】",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-badou/walk-badou-6_WZ1qlF98id.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675298697963", w: 1885, h: 2048 },
    scheduleTitle: "演出歷程",
    schedule: `2022年
10/08（六）14:30-17:00
10/09（日）14:30-17:00
10/14（五）13:30-16:00 (學生專場)
10/19（三）09:00-11:30 (學生專場)

路徑地點：基隆八斗子地區`,
    about: `慾望劇團於2022年推出全新的八斗子走讀路徑，再度入選走讀臺灣計畫，並與雞籠卡米諾攜手合作，秉持「走讀臺灣」的精神，以八斗子的「女巫傳說」為主題，參考《女巫島神秘事件簿》及《北方海岸的漁村故事》兩本書的內容，透過導覽及戲劇，帶領大家走進書中故事，看見北部火力發電廠建設現場、中元祭望海巷的放水燈、礦工的坑內日常、漁船回來趕緊送魚寮的鮮味等。

【製作名單】
計畫主持人/戲劇編導｜黃品文
導覽講師｜雞籠卡米諾
行銷宣傳｜林佳慧
平面設計｜葉雨涵 洪珮蓉
執行製作｜葉智凱
演 員｜葉智凱 陳彥竹 林千苓 魏兆彣
工作人員｜吳盈蓁 裴誼宸`,
    videos: ["https://www.facebook.com/desiretroupe/videos/684131979963942/"],
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-badou/walk-badou-1_jQL-oSigx.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675298697651", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-badou/walk-badou-2_opMEFeZ3f.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675298697521", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-badou/walk-badou-3_2O6OwJuAd.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675298697609", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-badou/walk-badou-4_WjTTZF-YJ.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675298697477", w: 2048, h: 1536 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-badou/walk-badou-5_cgMVjlt7a9.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675298697978", w: 2048, h: 1225 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-badou/walk-badou-6_WZ1qlF98id.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675298697963", w: 1885, h: 2048 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-badou/walk-badou-7_GnqOw3s6_.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675298698002", w: 2048, h: 1464 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-badou/walk-badou-8_T1x6-1ptIX.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1675298698124", w: 2048, h: 1523 },
    ],
    legacy: "originalProductLocal.html#popup10",
  },
  {
    slug: "shawan-memory",
    category: "showcase",
    tags: ["走讀劇場"],
    years: [2021, 2022],
    kicker: "走讀路徑",
    title: "【被掏空的沙灣記憶：砲彈與游泳衣】",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-read-taiwan/245527031_4416553858452198_7355910931996026565_n_3IbGm0kY3.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644302312566", w: 1316, h: 1041 },
    scheduleTitle: "演出歷程",
    schedule: `2021年
10/16（六）14:00-17:00 大沙灣地區
10/17（日）14:00-17:00 大沙灣地區
10/25（一）13:00-16:00 大沙灣地區(學生專場)
10/26（二）13:00-16:00 大沙灣地區(學生專場)

2022年 基隆市學習型城市
09/20（二）09:50-11:20 (學生專場)
09/23（五）14:20-15:50 (學生專場)
09/30（五）13:00-14:30 (學生專場)

路徑地點：基隆大沙灣地區`,
    about: `文化部以「走讀臺灣」為主題，推動「文本」結合「走讀文化路徑」之閱讀體驗推廣活動，志在創造「走」與「讀」之連結，「走讀臺灣」作為臺灣響應世界閱讀日之特色活動與指標品牌，邀請大家一起成為「走讀人」，在心中種下閱讀的種子，靜心等候，閱讀的生命如新生的嫩芽，緩緩生根成為未來的大樹。

【路徑介紹】
基隆大沙灣原本是海水浴場，有著黃金沙灘，但因基隆港築港計劃而填海成貨櫃碼頭，過去的海水浴已不復見，而曾發生於沙灣的清法戰爭戰場也只剩下一隅法國公墓。本次走讀藉由「消失的砲彈與游泳衣」帶出當地塵封已久的故事，並參考台灣總督府檔案基隆地圖，循著基隆歷史路線，並在路徑途中結合情境戲劇演出，讓民眾用體驗的方式更加了解當時的情景，藉由書籍、導覽、與戲劇的結合，使民眾更加沈浸於當時的時空背景。

戲劇編導：黃品文
導覽講師：單彥博（Mike）
行政：游喻仁
行銷宣傳：林佳慧
平面設計：賴杏玫
執行製作：鄭孟庭
演員：許騎凱、鄭孟庭、陳彥竹、吳盈蓁
聲音演員：Mehdi-Frédéric Benhassaïn（班梅狄）、林安

指導單位：文化部
主辦單位：慾望劇團
導覽合作：雞籠卡米諾`,
    videos: ["https://www.facebook.com/desiretroupe/videos/215467480698658/"],
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-read-taiwan/245361560_4416556378451946_2089310020812038118_n_BWOZ_UMMN.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644302320019", w: 2048, h: 1153 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-read-taiwan/245640740_4416557021785215_1959012418182031017_n__AtDAHUat.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644302320211", w: 2048, h: 1153 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-read-taiwan/245440756_4416555398452044_767411583899327887_n_4d9rwS_oF.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644302320563", w: 2048, h: 1272 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-read-taiwan/246245696_4416555858451998_1272376376618332322_n_qsvQ8n2ra.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644302318641", w: 1911, h: 1075 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-read-taiwan/245542877_4416554765118774_1167114496968478485_n__QJn-tAlS.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644302317196", w: 1503, h: 985 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-read-taiwan/245109746_4416554998452084_1580735883125776224_n_CTGG_2E6p8E.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644302314855", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-read-taiwan/245969977_4416554325118818_5450443187902294314_n_VSYRltsN0ze.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644302313293", w: 1466, h: 760 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-read-taiwan/245527031_4416553858452198_7355910931996026565_n_3IbGm0kY3.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644302312566", w: 1316, h: 1041 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-read-taiwan/245208891_4416554555118795_6294357008847361769_n_qaQVO8ChE.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644302312130", w: 1577, h: 1009 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-read-taiwan/245213068_4416554071785510_6965783106308353943_n_2bUvNXV6L_.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644302311706", w: 1399, h: 885 },
    ],
    legacy: "originalProductLocal.html#popup8",
  },
  {
    slug: "youwant-night-3",
    category: "showcase",
    tags: ["舞台劇", "走讀劇場"],
    years: [2021],
    title: "慾望之夜",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/youwant-night-3/243877261_4372880519486199_1411312234676599295_n_KHGY-RAlD.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644303806885", w: 2048, h: 1251 },
    scheduleTitle: "演出歷程",
    schedule: `2021年 10/02 基隆市區

【路線一】隱身城市中 13:30/15:30
導遊：基隆小甜心 韓佩樺

《基隆商－阿霞的故事》
｜編創：林安
｜演員：呂岱樺、樊仲哲
作品主題自「基隆與馬祖的通商故事」延伸

《16號碼頭的柑仔店》
｜編創：吳盈蓁
｜演員：謝佳軒、黃敬恩、詹瑀宸、葉智凱
作品主題自「基隆老柑仔店」延伸

【路線二】今晚要不要回家 18:00/20:00
導遊：天兵導遊 蔡晧正

《上車回家》
｜編創：梁譯
｜演員：陳彥竹、鄭孟庭、盧柏昌
作品主題自「基隆的通勤回憶」延伸

《尋找一條離鄉的路》
｜編創：郭宸瑋
｜演員：王婷、許庭禎
作品主題自「異鄉客對基隆地景回憶」延伸`,
    about: `慾望劇團帶著2021新團員們探索基隆新故事，本次路線中的小演出是由團員進行田野調查，完成資料搜集、訪問及故事採集，歷經作品編創討論，與演員排練完成最終短劇演出！
而戲與戲之間的串連，則由品文導演帶領兩位風格迥異的演員扮演導遊，帶領觀眾穿梭基隆市區一隅，來完成戲後的交流對話。「交流對話」與其說是座談，我們更期待它成為一個大型田調現場，「你」就是我們取材的對象，「你」就是我們故事中的一員。

計畫主持人｜黃品文
行政/執行製作｜游喻仁
宣傳｜林佳慧
技術統籌｜葉禹廷
田調/創作指導｜蔡晧正
主視覺設計｜葉雨涵
參與計畫團員｜陳彥竹、鄭孟庭、吳盈蓁、林千苓、林安、梁譯、謝佳軒、呂岱樺、郭宸瑋
指導單位｜文化部、基隆市政府
主辦單位｜基隆市文化局、慾望劇團
＊此演出獲110年基隆市傑出演藝團隊獎助計畫`,
    videos: ["https://www.facebook.com/desiretroupe/videos/284125150174701/"],
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/youwant-night-3/243877261_4372880519486199_1411312234676599295_n_KHGY-RAlD.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644303806885", w: 2048, h: 1251 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/youwant-night-3/243076226_4372881599486091_5019767889477923353_n_o2cz4nx76bv.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644303806352", w: 2048, h: 1613 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/youwant-night-3/243052984_4372880839486167_742288782738685032_n_HA47xn6M_.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644303805383", w: 1459, h: 1093 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/youwant-night-3/243044528_4372881199486131_4348728242680311261_n_pVKxUcawn.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644303804429", w: 1106, h: 1474 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/youwant-night-3/243937837_4372881889486062_1072451321244826814_n_VVgPvn39z.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644303803033", w: 1178, h: 2048 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/youwant-night-3/244352259_4372880986152819_2149281614402638458_n_Nlg_Wr59R.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644303802169", w: 1200, h: 900 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/youwant-night-3/243521891_4372882022819382_3474824890475985555_n_notrCwoi1U.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644303802034", w: 1088, h: 1022 },
    ],
    legacy: "activityAct.html#popup6",
  },
  {
    slug: "pink-bird",
    category: "showcase",
    tags: ["跨域合作", "台語作品"],
    years: [2021],
    title: "《清法戰爭－粉鳥精》",
    byline: "ft.中華民國傳統民俗文化協會",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/pink-bird/1636767940843_9QqwsihRw_.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644311754134", w: 1022, h: 859 },
    scheduleTitle: "演出歷程",
    schedule: `2021年
11/13（六）19:00 線上直播演出`,
    about: `北管與現代戲劇結合，以基隆法國公墓「清法戰爭」為主題背景，加入勇12戰鴿素材、張李成與林朝棟的事蹟與傳說，結合傳統戲曲神靈顯身的常見橋段，幻化成粉鳥精與龍虎將軍。

故事敘述志宏為了拍電影而回到基隆老宅找資料，聽說他曾曾祖父大米曾於136年前參與過清法戰爭，而大米養的鴿子(粉鳥精)突然現身，直接帶志宏一探當年戰爭情景；山神顯靈派出龍虎將軍協助抵禦法軍，最終清兵戰勝，而客死異鄉的法國士兵的鬼魂，至今是否安寧呢？`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/pink-bird/1636767992932_R6Q5PPjeQ.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644311754236", w: 904, h: 608 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/pink-bird/1636767980568_q_xttr-wO.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644311754563", w: 1475, h: 820 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/pink-bird/1636767940843_9QqwsihRw_.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644311754134", w: 1022, h: 859 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/pink-bird/1636767193949_yLhYBf6bn.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644311753588", w: 1169, h: 828 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/pink-bird/1636767201895_zr-gs21dV.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644311753622", w: 1094, h: 836 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/pink-bird/1636767152403_ThOyI8Au5.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644311753588", w: 1286, h: 989 },
    ],
    legacy: "activityAct.html#popup8",
  },
  {
    slug: "memory-speak",
    category: "showcase",
    tags: ["社造活動"],
    years: [2021],
    title: "《記憶說...》戲劇樂遊趣",
    byline: "中山樂齡中心x慾望劇團",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/memory-speak/259236241_4522716297835953_409239257585199777_n_PFHvMMArKF.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644312973312", w: 2048, h: 1253 },
    scheduleTitle: "演出歷程",
    schedule: `2021年
11/19（五）11:20 中山國小
11/20（六）15:00/16:00 委託行街
12/11（六）16:20 東岸廣場`,
    about: `基隆市政府教育處學習型城市計畫中，由中山樂齡中心與慾望劇團共同合作的戲劇共創工作坊－『記憶說‧‧‧』戲劇樂遊趣，集結了樂齡姐姐們的在地故事，改編成為獨具基隆味的劇本！

《曾經的網美勝地_中正公園》
這個劇本集結了姐姐們關於中正公園的回憶，它曾經是校外教學的熱門景點，有可以走進去的巨大觀音像，還有怎麼投都投不準的許願池，有農曆七月熱鬧的中元祭科儀活動，還有各種攤販叫賣、吃的玩的五花八門，姐姐們生動的肢體表演，搭配預錄的配音及音樂，完成流暢有趣的故事！

《暗眠摸的防空洞》讀劇演出
樂齡姐姐們透過聲音及簡單的肢體走位，講述一個關於基隆防空洞的故事，人們最初在防空洞避難的害怕恐懼，後來逐漸變成孩子又愛又怕的探險處，到現在慢慢的轉變為與文創結合的空間，在我們即將淡忘它的歷史前，姐姐們透過演出將它的故事傳遞給大家`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/memory-speak/259624407_4522718701169046_1453955170048509318_n_MIHNU6VFf.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644312985843", w: 2002, h: 2048 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/memory-speak/259375122_4522715894502660_7176779632418674205_n_vTtNbBs-S.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644312984659", w: 2048, h: 1099 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/memory-speak/259457058_4522718147835768_8173392049653884414_n_x7ob7IZTpV.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644312984862", w: 2048, h: 1284 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/memory-speak/259420508_4522717711169145_4571003499870010034_n_CqdZk9v3f.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644312984586", w: 2048, h: 1379 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/memory-speak/259408962_4522717271169189_6785904184843094491_n_9X1S2y3Z8Qw.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644312983887", w: 2048, h: 1547 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/memory-speak/259279430_4522715387836044_4722218471401879776_n_tcnQA7WJzJe.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644312981678", w: 2048, h: 1588 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/memory-speak/259316086_4522716917835891_2212744501845887571_n_Puffwb0oZp.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644312978910", w: 2048, h: 1383 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/memory-speak/259236241_4522716297835953_409239257585199777_n_PFHvMMArKF.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644312973312", w: 2048, h: 1253 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/memory-speak/259231583_4522719117835671_6632176782439054587_n_dLpEeoF_-.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644312968255", w: 2048, h: 990 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/memory-speak/257627139_4519208061520110_7142227888583475387_n_FpUoTP_lfD.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644312966130", w: 1316, h: 772 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/memory-speak/257460929_4519208401520076_5346632511521112297_n_-617p0Qve6l.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644312966202", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/memory-speak/257573458_4519208171520099_5492510830705709263_n_VpyVms9vU.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644312965997", w: 1252, h: 933 },
    ],
    legacy: "activityAct.html#popup9",
  },
  {
    slug: "old-young-small",
    category: "showcase",
    tags: ["社造活動", "邀演合作", "角色扮演"],
    years: [2021],
    title: "《老青少Party》",
    byline: "ft.教育處終身學習博覽會",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/old-young-small/241200083_4592829734157942_1954516529137153560_n_qCI5u9sNrQ.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644310665544", w: 1293, h: 778 },
    scheduleTitle: "演出歷程",
    schedule: `2021年 12/11 東岸商場三樓主舞台
14:00/15:00/16:00 歌舞表演
隨機於人群中互動演出`,
    about: "",
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/old-young-small/267143772_4592829410824641_8617772734735306592_n_n86NDYBuu.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644310675487", w: 1932, h: 1576 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/old-young-small/265178331_4592829647491284_7887880723655795435_n_tjc9rxXGNE.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644310674747", w: 1910, h: 1550 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/old-young-small/266629557_4592830187491230_2791351381659512382_n_TNKAWcpnw.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644310672768", w: 1565, h: 961 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/old-young-small/266609106_4592830070824575_8179535720858766097_n_TWOnVozkNEx.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644310668025", w: 1103, h: 1472 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/old-young-small/266220685_4592829510824631_4726426144439467086_n_x7LPoVouv.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644310667355", w: 1086, h: 815 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/old-young-small/266814844_4592830377491211_3314024539851454567_n_JZJbKQ0Fn.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644310666339", w: 759, h: 1169 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/old-young-small/265748376_4592829960824586_4628920198198293551_n_QXDSZTrMcir.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644310666965", w: 1306, h: 986 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/old-young-small/241200083_4592829734157942_1954516529137153560_n_qCI5u9sNrQ.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644310665544", w: 1293, h: 778 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/old-young-small/267366075_4592829837491265_7315867967845403108_n_zqEyHPYDu.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644310665273", w: 1157, h: 1072 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/old-young-small/265437437_4592830270824555_3947326420036120261_n_riVB1Y65tOX.jpg?ik-sdk-version=javascript-1.4.3&updatedAt=1644310664915", w: 1505, h: 1042 },
    ],
    legacy: "activityAct.html#popup7",
  },
  {
    slug: "bremen-town-musicians",
    category: "showcase",
    tags: ["兒童劇", "跨域合作", "舞台劇"],
    years: [2018, 2021],
    kicker: "基隆交響管樂團x慾望劇團",
    title: "《布萊梅樂隊》",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/year-cover/08_WG6yp6WEQyNc.jpg", w: 960, h: 640 },
    scheduleTitle: "演出歷程",
    schedule: `2018年
07/15（日）19:00基隆東岸廣場
07/28（六）10:30碇祥里民活動中心
08/04（六）19:00百福公園
08/26（日）19:00禮東里無菸公園
09/02（日）17:00外木山觀海亭

2021年
10/10（日）16:00基隆沙灣歷史文化園區`,
    about: `農場裡的四隻動物，因為年紀太大了，牠們的主人要將牠們拋棄，動物們逃出後意外地聚在一起，並決定一起去布萊梅做城市樂手；究竟他們會一起經歷怎麼樣的冒險呢！？

本次基隆交響管樂團與慾望劇團合作演出德國經典童話《不來梅樂團》，將由管樂團以十人樂手的配置演奏全曲，搭配慾望劇團的兩位演員演出；演出時將由管樂團吹奏貫穿整全劇的曲目，並以不同樂器代表各種動物，而演員則利用靈活的肢體扮演四隻動物，與樂曲做搭配；同時演員也會與台下親子做互動，全劇充滿趣味性，是一場戲劇與音樂結合的盛大饗宴。

導演｜曾國豪
說書人｜黃品文
演員｜李翰儒、陳怡安、張筠庭`,
    videos: ["https://www.facebook.com/desiretroupe/videos/1758378320936445/"],
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/bramay-club/_____1_xufCIjcjOCT.jpg", w: 1080, h: 918 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/bramay-club/_____2_VVQBF3g-sdxL.jpg", w: 1080, h: 918 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/bramay-club/_____3_0GyqXGSjMKiw.jpg", w: 1080, h: 918 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/bramay-club/_____4_7l3rUj1jHtoO.jpg", w: 1080, h: 918 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/bramay-club/_____5_BQ9Bw4fTI8xf.jpg", w: 1080, h: 918 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/bramay-club/_____6_2cKDL5qO9FuP.jpg", w: 1080, h: 1051 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/bramay-club/_____7_d_49P8nXp6BU.jpg", w: 1080, h: 1051 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/bramay-club/_____8_9P3EF-C0f-vE.jpg", w: 1080, h: 1051 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/bramay-club/_____9_R-uMmPe5Age.jpg", w: 1080, h: 1048 },
    ],
    legacy: "originalProductParent.html#popup2",
  },
  {
    slug: "youwant-night-2",
    category: "showcase",
    tags: ["舞台劇", "走讀劇場"],
    years: [2020],
    title: "慾望之夜II",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-cover/05_9zzoznHg5.png", w: 293, h: 195 },
    scheduleTitle: "演出歷程",
    schedule: `2020年 基隆尚智國小
12/5（六）18:30-21:00`,
    about: `一個慾望想與粉絲們有更多交流相處機會的活動、一個想與在地有更多連結並挖掘更多故事的計畫。
3位演員化身為剛熄燈的尚智國小的學生，帶著參與者一路從三坑車站走向尚智國小，並介紹周邊的文化風土。到了尚智國小，等待著的是3堂不一樣的「課程」---由劇團團員們透過田調蒐集到的資訊，創作而成的3齣短劇：
《程車之計》生動演繹基隆獨特的計程車「叫客」文化。超載、討價還價、或是和客人變朋友的各種司機，充滿濃濃在地人情味的小品戲劇。
《阿姊的戲院攻略》民國50-60年代，基隆戲院的全盛時期。情竇初開的弟弟向姊姊請益，如何在看戲時突破女孩心房的「攻略」，戲院的迷人之處，且聽阿姊娓娓道來。
《北方的聲音》北管，曾是台灣最流行的表演之一。基隆也曾發生過激烈的北管派系械鬥。劇中將北管兩大派系「西皮」、「福祿」幻化成犀牛與梅花鹿兩個角色，將派系鬥爭透過演員的肢體表現呈現出來。`,
    columns: [
      `特色導覽及串場
｜編創：黃品文
｜演員：沈柏岑、黃敬恩、盧柏昌`,
      `《程車之計》
｜編創：周彥邦
｜演員：黃秋容、李岳翰、陳昱岑
作品主題自「基隆撿客文化」延伸`,
      `《阿姊的戲院攻略》
｜編創：李沛湘
｜演員：林宜靜、詹博丞、吳銓勤
作品主題自「老舊電影院」延伸`,
      `《北方的聲音》
｜編創：陳彥竹
｜演員：鄭孟庭、吳亦展、蔡晧正
作品主題自「北管文化」延伸`,
      `計畫主持人｜黃品文
行政/執行製作｜游喻仁
駐團藝術家｜賴震澤
田調指導｜蔡晧正
技術統籌｜葉禹廷
主視覺設計｜葉雨涵
參與計畫團員｜周彥邦、陳彥竹、李沛湘、鄭孟庭`,
    ],
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/youwant-night-2/%E6%85%BE%E6%9C%9B%E4%B9%8B%E5%A4%9C%E4%BA%8C1_O5_qw43X5Ag.jpg", w: 1422, h: 992 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/youwant-night-2/%E6%85%BE%E6%9C%9B%E4%B9%8B%E5%A4%9C%E4%BA%8C2_JQ9o1A5Iu.jpg", w: 1399, h: 1048 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/youwant-night-2/%E6%85%BE%E6%9C%9B%E4%B9%8B%E5%A4%9C%E4%BA%8C3_dvlQ1XWL47G.jpg", w: 2048, h: 1536 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/youwant-night-2/%E6%85%BE%E6%9C%9B%E4%B9%8B%E5%A4%9C%E4%BA%8C4_UHBSEYbqs.jpg", w: 2048, h: 1627 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/youwant-night-2/%E6%85%BE%E6%9C%9B%E4%B9%8B%E5%A4%9C%E4%BA%8C5_rXXV0Mddb.jpg", w: 2048, h: 1733 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/youwant-night-2/%E6%85%BE%E6%9C%9B%E4%B9%8B%E5%A4%9C%E4%BA%8C6_ZaK_9L73c.jpg", w: 2048, h: 1536 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/youwant-night-2/%E6%85%BE%E6%9C%9B%E4%B9%8B%E5%A4%9C%E4%BA%8C7_m4qr-4ZhYxy.jpg", w: 1141, h: 856 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/youwant-night-2/%E6%85%BE%E6%9C%9B%E4%B9%8B%E5%A4%9C%E4%BA%8C8_rO3Fuk4Cv.jpg", w: 2048, h: 1536 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/youwant-night-2/%E6%85%BE%E6%9C%9B%E4%B9%8B%E5%A4%9C%E4%BA%8C9_XC4gTJQ5X.jpg", w: 2048, h: 1536 },
    ],
    legacy: "activityAct.html#popup1",
  },
  {
    slug: "forever-home-smell",
    category: "showcase",
    tags: ["邀演合作"],
    years: [2020],
    kicker: "新北市眷村文化節－眷味召集令",
    title: "《永遠的家鄉味》",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-cover/02_SY9KDxvyN.png", w: 295, h: 195 },
    scheduleTitle: "演出歷程",
    schedule: `2020年 三重空軍一村
10/10（日）15:00`,
    about: `爺爺100歲生日快到了，雅婷回到眷村老家，想找到奶奶在世時的食譜，在爺爺生日這天煮家鄉眷村菜，讓爺爺的思念可以被撫慰，卻一無所獲。正當雅婷苦惱時，聽見鄰居叔叔下棋和嬸嬸拍打棉被的聲音，荒廢這麼久的老眷村竟然還有人住！雅婷向叔叔嬸嬸尋求幫忙，雖忘記家鄉菜的名字，但小時候吃的滋味卻無法忘懷。
四人循著雅婷口中的味道，推敲出爺爺山東的家鄉菜，藉由叔叔嬸嬸俐落出菜，並在做菜過程中帶出爺爺奶奶這一生的酸甜辣苦。螞蟻上樹、山東大饅頭、涼拌菜、小米粥、蔥油餅等多道眷村菜。每料理一道菜，雅婷就回憶起爺爺曾說過的故事，那些故事彷彿真實地出現在眼前般。一起跟雅婷享用美味的眷村菜吧！

編導｜黃品文
演員｜賴震澤、徐祖逸、葉巧雯、鄭孟庭
執行製作｜鄭孟庭
音效執行｜黃品文`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/forever-home-smell/%E5%AE%B6%E9%84%89%E5%91%B31_Sh0MqyOBz.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/forever-home-smell/%E5%AE%B6%E9%84%89%E5%91%B32_j9spYT5Piq.jpg", w: 950, h: 745 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/forever-home-smell/%E5%AE%B6%E9%84%89%E5%91%B33_JRYPY32J190.jpg", w: 1442, h: 1082 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/forever-home-smell/%E5%AE%B6%E9%84%89%E5%91%B34_YQ6QzMyFz.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/forever-home-smell/%E5%AE%B6%E9%84%89%E5%91%B35_csujPHOFy.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/forever-home-smell/%E5%AE%B6%E9%84%89%E5%91%B36_SLSTzOKQLn.jpg", w: 1018, h: 683 },
    ],
    legacy: "activityAct.html#popup2",
  },
  {
    slug: "military-talk-normal",
    category: "showcase",
    tags: ["邀演合作", "角色扮演"],
    years: [2020],
    kicker: "台北眷遊記",
    title: "《眷村話家常》",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-cover/03_-MpWWlIqnqE5.png", w: 295, h: 195 },
    scheduleTitle: "演出歷程",
    schedule: `2020年 四四南村
10/09（六）11:00/14:00`,
    about: `透過眷村主題之角色扮演，展現出過去眷村日常，在村裡閒晃的村長、邊洗衣服邊閒聊的眷村媽媽、柑仔店老闆、到處玩耍惡作劇的眷村小孩、還有疑似停留在過去時空的⋯⋯！？藉由小互動遊戲增添民眾參與，並透過互動遊戲觸發小劇情，讓觀眾彷彿回到過去的眷村時光！

編導｜黃品文
演員｜李翰儒、黃秋容、葉巧雯、徐祖逸、師恩、葉智凱
執行製作｜周彥邦`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/military-talk-normal/%E7%9C%B7%E6%9D%911_cHqi0S7m3.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/military-talk-normal/%E7%9C%B7%E6%9D%912__snA8-k9_.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/military-talk-normal/%E7%9C%B7%E6%9D%913_4BJKLI4yN.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/military-talk-normal/%E7%9C%B7%E6%9D%914_qYKbnpb_b.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/military-talk-normal/%E7%9C%B7%E6%9D%915_f1RqSSNyE5Y.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/military-talk-normal/%E7%9C%B7%E6%9D%916_M1GWAY9zv.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/military-talk-normal/%E7%9C%B7%E6%9D%917_mM2kj-ipauni.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/military-talk-normal/%E7%9C%B7%E6%9D%918_1r00pgoiM.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/military-talk-normal/%E7%9C%B7%E6%9D%919_Uq86K4x95.jpg", w: 1478, h: 1108 },
    ],
    legacy: "activityAct.html#popup3",
  },
  {
    slug: "youwant-night-1",
    category: "showcase",
    tags: ["舞台劇", "走讀劇場"],
    years: [2020],
    title: "慾望之夜I",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-cover/04_MCfeVJdTTy.png", w: 297, h: 197 },
    scheduleTitle: "演出歷程",
    schedule: `2020年 基隆太平國小
6/6（六）
午場【夏日的慾望咖啡香】
15:00-17:30
晚場【夏夜的慾望酒氣】
18:30-21:00`,
    about: `一個慾望想與粉絲們有更多交流相處機會的活動、一個想與在地有更多連結並挖掘更多故事的計畫。
由在地居民導覽，帶領參與者認識太平國小周邊的人文特色及故事，建立與在地的連結。
還有兩場慾望原創的短劇演出。短劇是由團員在基隆進行田野調查之後，以田調內容衍生出的故事改編創作而成。
《褐・群咖啡》最後一天營業的褐群咖啡店，老客人們一一上門，和老闆娘一如往常的談笑中，隱含著各自的不捨與無奈，看似簡單的日常卻蘊含人與人之間深厚的情感。
《那些看不見的》基隆曾經風光一時的人造運河「旭川河」，在城市發展中不再被需要，於是被高樓掩蓋而逐漸消失了蹤跡。短劇展示了過去河邊熱鬧的生活光景。`,
    columns: [
      `《褐・群咖啡》
｜編創：周彥邦
｜演員：李沛湘、黃鈺賢、葉巧雯、蔡晧正
作品主題自「基隆咖啡文化」延伸`,
      `《那些看不見的》
｜編創：鄭孟庭
｜演員：許騎凱、黃敬恩、柯家豪
作品主題自「旭川河」延伸`,
      `計畫主持人｜黃品文
行政/執行製作｜游喻仁
駐團藝術家｜賴震澤
田調指導｜蔡晧正
技術統籌｜葉禹廷
主視覺設計｜葉雨涵
參與計畫團員｜周彥邦、陳彥竹、李沛湘、鄭孟庭、黃敬恩`,
    ],
    videos: ["https://www.facebook.com/desiretroupe/videos/3055301337918717/"],
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/youwant-night-1/%E6%85%BE%E6%9C%9B%E4%B9%8B%E5%A4%9C1_OqWCZ62R_.jpg", w: 2048, h: 1367 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/youwant-night-1/%E6%85%BE%E6%9C%9B%E4%B9%8B%E5%A4%9C2_Y_EYkCmHUK6.jpg", w: 2048, h: 1367 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/youwant-night-1/%E6%85%BE%E6%9C%9B%E4%B9%8B%E5%A4%9C3_4yB5k3o3-L.jpg", w: 2048, h: 1367 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/youwant-night-1/%E6%85%BE%E6%9C%9B%E4%B9%8B%E5%A4%9C4_eZ8JuyQe5.jpg", w: 2048, h: 1367 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/youwant-night-1/%E6%85%BE%E6%9C%9B%E4%B9%8B%E5%A4%9C5_RXnLl_14kptu.jpg", w: 2048, h: 1367 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/youwant-night-1/%E6%85%BE%E6%9C%9B%E4%B9%8B%E5%A4%9C6_AbYocXOcfq3.jpg", w: 2048, h: 1367 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/youwant-night-1/%E6%85%BE%E6%9C%9B%E4%B9%8B%E5%A4%9C7_q1kr3BTAwT.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/youwant-night-1/%E6%85%BE%E6%9C%9B%E4%B9%8B%E5%A4%9C8_VgL4iY5xz.jpg", w: 2048, h: 1367 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/youwant-night-1/%E6%85%BE%E6%9C%9B%E4%B9%8B%E5%A4%9C9_4odQNnSn6PK.jpg", w: 2048, h: 1367 },
    ],
    legacy: "activityAct.html#popup4",
  },
  {
    slug: "water-shower",
    category: "showcase",
    tags: ["走讀劇場"],
    years: [2020],
    kicker: "基隆時空漫遊指南",
    title: "《金爍爍的海水浴》",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/water-shower/%E9%87%91%E7%88%8D%E7%88%8D7_XPOT9PjTd.jpg", w: 1238, h: 696 },
    scheduleTitle: "演出歷程",
    schedule: `2020年 基隆要塞司令部校官眷舍
10/31（六）14:00/15:00/16:00`,
    about: `你知道基隆曾經有全台灣最熱鬧的海水浴場嗎？
一百多年前的日治時期
有一座「大沙灣海水浴場」
就座落於現在的基隆港9-15號碼頭
那時候，自全台各地的人們
都爭相來玩水游泳、搭船觀光、做日光浴
有餐廳、有小販、有水上滑梯跟跳台、還有休憩室
後來為了發展經濟，需要擴建港口
海水浴場就被填平了
雖然我們已經看不到熱鬧又美麗的海水浴場
但慾望劇團要把那段故事演給你看
那是一群人心中曾經閃閃發亮的珍貴故事
來看戲吧，讓那些故事住進你心裡！

編導｜黃品文
演員｜許騎凱、黃秋容、鄭孟庭、周家嘉、申芳寧、李沛湘、葉智凱、周彥邦
執行製作｜鄭孟庭
音效執行｜陳彥竹`,
    videos: ["https://www.facebook.com/klcgfans/videos/815546845846223/"],
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/water-shower/%E9%87%91%E7%88%8D%E7%88%8D1_2fVPFbs8q.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/water-shower/%E9%87%91%E7%88%8D%E7%88%8D2_eMgu0pz5L.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/water-shower/%E9%87%91%E7%88%8D%E7%88%8D3_d-y-uXwdJ.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/water-shower/%E9%87%91%E7%88%8D%E7%88%8D4_F8m5bbAgZ.jpg", w: 1280, h: 720 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/water-shower/%E9%87%91%E7%88%8D%E7%88%8D5_pKXUL2LHq.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/water-shower/%E9%87%91%E7%88%8D%E7%88%8D6_UiH9RIJzWZz.jpg", w: 1363, h: 1022 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/water-shower/%E9%87%91%E7%88%8D%E7%88%8D7_XPOT9PjTd.jpg", w: 1238, h: 696 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/water-shower/%E9%87%91%E7%88%8D%E7%88%8D8_r30HqYF_-.jpg", w: 2048, h: 1151 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/water-shower/%E9%87%91%E7%88%8D%E7%88%8D9_K3f5aegccPr.jpg", w: 2048, h: 1152 },
    ],
    legacy: "originalProductLocal.html#popup5",
  },
  {
    slug: "walk-light",
    category: "showcase",
    tags: ["走讀劇場"],
    years: [2020],
    kicker: "第二屆城市劇場行動【走‧光】",
    title: "《時‧行過的所在》",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/year-cover/01_kr4ofwR3nO1-.jpg", w: 1274, h: 853 },
    scheduleTitle: "演出歷程",
    schedule: `2020年 富順行委託行
10/15（四）19:30
10/16（五）19:30
10/18（日）19:30
10/23（五）19:30
10/24（六）19:30
10/25（日）19:30
10/30（五）19:30
10/31（六）19:30
11/01（日）19:30`,
    about: `什麼是流行？
基隆的委託行就是當時風靡全台灣的最流行。
在那個五光十色的年代，委託行就像一個秘境，來自海外的高檔舶來品讓一般人不敢靠近，如今現在的那個「曾經」之地，在琳瑯滿目的櫥窗裡，展示著許多不容小瞧的服飾精品。穿插在此、隱隱透露的還有窸窣交談的聲音，彷彿能讓你親臨現場，回到屬於那個年代的生活日常，一探基隆委託行的絕代風華。
轉手船員走私物品前進陸地的碼頭海蟑螂、盯上客人灑錢不要緊的酒家女、查緝走私物品的警備總部，當年流轉於此的角色當然不止於此，來唷來走看聽，跟著他們一起華麗登場，回到那時候《時·行過的所在》。

指導單位｜文化部、基隆市政府
主辦單位｜基隆市文化局
策展團隊｜李奕緯、周翊誠、黃品文、鄭絜真

《時·行過的所在》
演出單位｜慾望劇團
編導｜黃品文
技術執行｜葉禹廷
編曲/配樂｜陳則皞
執行製作｜鄭孟庭
演員｜許騎凱、鄭孟庭、吳亦展`,
    videos: ["https://www.facebook.com/keelungtides/videos/1457254637987815/"],
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-light/__1_tRTsQz4gcuHn.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-light/__2_ryrdkCkb_04c.jpg", w: 1478, h: 1108 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-light/__3_m6raZNQKPOch.jpg", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-light/__4_pyUt7Jfqf69S.jpg", w: 1568, h: 1044 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-light/__5_jC-yKjAXjyXt.jpg", w: 1568, h: 1044 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-light/__6_JtYaIixGoH2a.jpg", w: 1568, h: 1044 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-light/__7_4PDbOEERUqIU.jpg", w: 1568, h: 1044 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-light/__8_jYziYDvGAWYh.jpg", w: 2048, h: 1365 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/local/walk-light/__9_OngdeT3x0N1U.jpg", w: 2048, h: 1365 },
    ],
    legacy: "originalProductLocal.html#popup1",
  },
  {
    slug: "ling-home-garden",
    category: "showcase",
    tags: ["邀演合作", "角色扮演"],
    years: [2019],
    title: "林家花園角色扮演",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/ling-home-garden/%E6%9E%97%E5%AE%B6%E8%8A%B1%E5%9C%921_UxZy9vgvd.jpg", w: 960, h: 720 },
    scheduleTitle: "演出歷程",
    schedule: `2019年 板橋林家花園
5/3（五）15:30-16:30
5/5（日）15:30-16:30`,
    about: `板橋林家花園是在清道光時期建立，慾望劇團為了讓現場觀眾感受建築本身的古典氛圍，以幽默詼諧的方式，詮釋清代的皇上、皇后、貝勒、格格、千金、太監等角色，在林家花園各處演出情境短劇、也與現場觀眾即興互動，並帶來優美的原創舞蹈。

編導、統籌｜黃品文
編舞｜陳巧蓁
演員｜楊紘堉、李岳翰、黃勤文、陳巧蓁、許騎凱、田蕙淇、陳品瑜、林銀霈、李翰儒`,
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/ling-home-garden/%E6%9E%97%E5%AE%B6%E8%8A%B1%E5%9C%921_UxZy9vgvd.jpg", w: 960, h: 720 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/ling-home-garden/%E6%9E%97%E5%AE%B6%E8%8A%B1%E5%9C%922_-rCX1k0vC0G.jpg", w: 960, h: 798 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/ling-home-garden/%E6%9E%97%E5%AE%B6%E8%8A%B1%E5%9C%923_3bKGXBP6V.jpg", w: 960, h: 798 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/ling-home-garden/%E6%9E%97%E5%AE%B6%E8%8A%B1%E5%9C%924_Jkdk6-Wbl.jpg", w: 960, h: 798 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/ling-home-garden/%E6%9E%97%E5%AE%B6%E8%8A%B1%E5%9C%925_CrJbQn-apYK.jpg", w: 960, h: 798 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/activity-act/activity-photo/ling-home-garden/%E6%9E%97%E5%AE%B6%E8%8A%B1%E5%9C%926_soon-EbUU.jpg", w: 960, h: 798 },
    ],
    legacy: "activityAct.html#popup5",
  },
  {
    slug: "pharaoh-magic-carpet",
    category: "showcase",
    tags: ["兒童劇", "跨域合作", "舞台劇"],
    years: [2018],
    kicker: "綻放中東舞團x慾望劇團",
    title: "《法老王的神奇魔毯》",
    cover: { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/year-cover/09_UbAjh8IydBr8.jpg", w: 5313, h: 2989 },
    scheduleTitle: "演出歷程",
    schedule: `2018年
07/22（日）19:00 碧庭
08/18（六）19:00 山海觀社區
09/01（六）19:00 永平兒童公園
09/08（六）19:00 文安里民活動中心
09/15（六）18:00 基金一路135巷籃球場`,
    about: `對埃及文化相當感興趣的東東，在書上發現疑似舞蹈的神秘圖騰，這時突然遇到了穿越時空的法老王！法老王將用他的神奇魔毯，帶著東東來一趟充滿神秘色彩的埃及舞蹈之旅囉！

本次舞團選用中東地區的市井小民生活舞曲，並結合不同器材增加舞蹈活潑性，同時與演員做搭配，由演員的戲劇表演帶動劇情發展，舞者在劇中以舞蹈表達不同的情境。本次也帶入許多新引進的舞蹈，包含埃及舞、棍子舞、shabby等；除了讓現場民眾與舞者一起搖擺外，棍子舞也顛覆一般大眾對肚皮舞的想像；兩位演員在劇中展現自身的絕活以獲得舞者的喜愛，他們將遇到不同類型的舞者並與之互動，同時不圖類型的舞蹈也將考驗著他們，隨著劇情推動，舞蹈與戲劇將如何結合？兩位演員究竟要如何獲得舞者的芳心呢？

編演｜黃品文
演員｜許騎凱、蕭昊祥`,
    videos: ["https://www.facebook.com/desiretroupe/videos/1758378320936445/"],
    photos: [
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/egyt-magic-tower/________1_yxfRSIARD72.jpg", w: 1920, h: 1440 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/egyt-magic-tower/________2_cXSodbmSCENL.jpg", w: 854, h: 480 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/egyt-magic-tower/________3_v-CqAw_sEvM6.jpg", w: 2048, h: 1152 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/egyt-magic-tower/________4_B0L1DYh6ipa8.jpg", w: 2048, h: 1536 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/egyt-magic-tower/________5_zVNO66DluI2q.jpg", w: 960, h: 640 },
      { src: "https://ik.imagekit.io/6kih0zmqlw/original-product/parent/egyt-magic-tower/________6_RthF6Z2gFxk1.jpg", w: 960, h: 540 },
    ],
    legacy: "originalProductParent.html#popup3",
  },
];
