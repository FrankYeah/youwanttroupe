import Link from "next/link";
import { Fragment } from "react";
import { Glossed } from "./Glossed";

/** 麵包屑：讓人知道自己在哪、一鍵回上一層（舊站的作品是彈窗，關掉之後要自己找回原本的位置） */
export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="目前位置" className="text-sm text-ash">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((it, i) => (
          <Fragment key={it.label}>
            {i > 0 && (
              <li aria-hidden="true" className="text-line">
                ／
              </li>
            )}
            <li>
              {it.href ? (
                <Link href={it.href} className="hover:text-peach">
                  <Glossed text={it.label} />
                </Link>
              ) : (
                <span aria-current="page" className="text-paper">
                  <Glossed text={it.label} />
                </span>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
