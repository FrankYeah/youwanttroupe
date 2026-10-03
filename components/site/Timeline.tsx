import type { TimelineYear } from "@/lib/types";
import { keepUnit } from "@/lib/text";

/** 慾望年表：左邊是年份大字（Stencil 鏤空體），右邊是那一年的事。舊站把年表塞在 300px 高的捲動框裡，這裡直接攤開 */
export function Timeline({ entries }: { entries: TimelineYear[] }) {
  return (
    <ol className="border-t border-line">
      {entries.map((t) => (
        <li key={t.years.join("-")} className="grid gap-3 border-b border-line py-8 md:grid-cols-12 md:gap-8 lg:py-10">
          <div className="md:col-span-3">
            <p className="font-stencil text-[clamp(3rem,7vw,5.25rem)] leading-[0.95] text-flame">
              {t.years.map((y, i) => (
                <span key={y} className={i > 0 ? "mt-1 block text-[0.55em] text-ash" : "block"}>
                  {y}
                </span>
              ))}
            </p>
          </div>
          <ul className="space-y-4 md:col-span-9 md:pt-2">
            {t.items.map((it) => (
              <li key={it.title} className="max-w-[44em]">
                <p className="text-lg leading-relaxed font-bold">{keepUnit(it.title)}</p>
                {it.detail && <p className="mt-1 leading-relaxed whitespace-pre-line text-ash">{keepUnit(it.detail)}</p>}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
