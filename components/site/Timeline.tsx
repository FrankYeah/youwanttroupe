import type { TimelineYear } from "@/lib/types";
import { keepUnit } from "@/lib/text";
import { Glossed } from "@/components/ui/Glossed";

/** 慾望年表：左邊是年份（2026-12 從橘色大鏤空字收成窄體白字，橘色只留給重點），右邊是那一年的事。舊站把年表塞在 300px 高的捲動框裡，這裡直接攤開 */
export function Timeline({ entries }: { entries: TimelineYear[] }) {
  return (
    <ol className="border-t border-line">
      {entries.map((t) => (
        <li key={t.years.join("-")} className="grid gap-3 border-b border-line py-8 md:grid-cols-12 md:gap-8 lg:py-12">
          <div className="md:col-span-3">
            <p className="font-num text-[clamp(1.75rem,3vw,2.5rem)] leading-none font-semibold text-paper">
              {t.years.map((y, i) => (
                <span key={y} className={i > 0 ? "mt-1 block text-[0.55em] text-ash" : "block"}>
                  {y}
                </span>
              ))}
            </p>
          </div>
          <ul className="space-y-4 md:col-span-9 md:pt-1">
            {t.items.map((it) => (
              <li key={it.title} className="max-w-[44em]">
                <p className="leading-relaxed font-bold"><Glossed text={keepUnit(it.title)} /></p>
                {it.detail && <p className="mt-1 leading-relaxed whitespace-pre-line text-ash"><Glossed text={keepUnit(it.detail)} /></p>}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
