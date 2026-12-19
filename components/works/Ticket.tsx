import { keepUnit, parseSchedule } from "@/lib/text";
import { Glossed } from "@/components/ui/Glossed";

/** 演出歷程做成一張票根：上半是標題，撕線下面是每個場次 */
export function Ticket({ title, schedule, workTitle }: { title: string; schedule: string; workTitle: string }) {
  const groups = parseSchedule(schedule);
  return (
    <section aria-label={title} className="ticket narrow-col px-6 pt-5 pb-6 [--notch-y:4.25rem]">
      <div className="flex h-12 items-end justify-between gap-4">
        <h2 className="font-display text-lg font-black">{title}</h2>
        <span className="truncate font-num text-sm font-semibold tracking-wide opacity-60">You Want Troupe</span>
      </div>
      <p className="sr-only">{workTitle}</p>
      <div className="ticket-tear mt-4 space-y-5 pt-5">
        {groups.map((g, i) => (
          <div key={i} className="space-y-0.5">
            {g.map((line, j) =>
              line.label ? (
                <p key={j} className="font-bold leading-snug">
                  <Glossed text={keepUnit(line.text)} />
                </p>
              ) : (
                <p key={j} className="font-num text-[1.05rem] font-semibold tabular-nums tracking-wide">
                  <Glossed text={keepUnit(line.text)} />
                </p>
              ),
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
