import { Fragment } from "react";
import { keepUnit, parseBlocks, parseInline } from "@/lib/text";
import { Glossed } from "./Glossed";

function Line({ text }: { text: string }) {
  return (
    <>
      {parseInline(keepUnit(text)).map((seg, i) =>
        seg.href ? (
          <a key={i} href={seg.href} target="_blank" rel="noopener" className="text-link">
            <Glossed text={seg.text} />
          </a>
        ) : (
          <Fragment key={i}>
            <Glossed text={seg.text} />
          </Fragment>
        ),
      )}
    </>
  );
}

/** 作品簡介、演職員名單：段落照原文斷行，「職稱｜名字」連續好幾行時排成兩欄名單 */
export function RichText({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div className={`space-y-6 ${className}`}>
      {parseBlocks(text).map((b, i) =>
        b.kind === "heading" ? (
          <h3 key={i} className="!mt-10 border-t border-line pt-5 text-[0.9375rem] font-bold tracking-wide text-peach first:!mt-0">
            <Glossed text={b.text} />
          </h3>
        ) : b.kind === "credits" ? (
          <dl key={i} className="grid grid-cols-[minmax(0,auto)_1fr] gap-x-5 gap-y-1.5 text-[0.9375rem] leading-relaxed">
            {b.rows.map((r, j) => (
              <Fragment key={j}>
                <dt className="text-ash">
                  <Glossed text={r.role} />
                </dt>
                <dd className="m-0">
                  <Line text={r.names} />
                </dd>
              </Fragment>
            ))}
          </dl>
        ) : (
          <p key={i}>
            {b.lines.map((l, j) => (
              <Fragment key={j}>
                {j > 0 && <br />}
                <Line text={l} />
              </Fragment>
            ))}
          </p>
        ),
      )}
    </div>
  );
}
