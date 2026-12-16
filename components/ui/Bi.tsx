/**
 * 介面固定字的中英兩份：中文平常顯示；英文模式（html.lang-en，見 components/site/LangSwitch.tsx）改顯示我們自己寫的英文，
 * 不交給機器翻譯（「慾望作品」直譯會變成 Works of Desire）。作品內文、介紹文字照樣由 Google 翻譯。
 */
export function Bi({ zh, en }: { zh: string; en: string }) {
  return (
    <>
      <span className="zh-only">{zh}</span>
      <span className="en-only notranslate" translate="no">
        {en}
      </span>
    </>
  );
}
