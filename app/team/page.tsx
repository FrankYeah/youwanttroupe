import type { Metadata } from "next";
import { team } from "@/content/site";
import { PageTitle } from "@/components/ui/PageTitle";
import { Picture } from "@/components/ui/Picture";

export const metadata: Metadata = {
  title: "慾望成員",
  description: `慾望劇團的成員：${team.map((m) => `${m.role}${m.name}`).join("、")}。`,
  alternates: { canonical: "/team/" },
};

export default function TeamPage() {
  return (
    <>
      <PageTitle title="慾望成員" en="Team" />
      <section className="wrap">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
          {team.map((m, i) => (
            <li key={m.name}>
              {/* 黑白照片照舊站；可以滑過的裝置上，滑過才變彩色 */}
              <div className="aspect-[3/4] overflow-hidden bg-plate-2">
                <Picture
                  img={m.photo}
                  alt={`${m.role} ${m.name}`}
                  sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 46vw"
                  max={960}
                  priority={i < 4}
                  className="size-full object-cover object-top grayscale transition-[filter] duration-500 [@media(hover:hover)]:hover:grayscale-0"
                />
              </div>
              <p className="mt-4 font-display text-2xl font-black">{m.name}</p>
              <p className="mt-0.5 text-ash">{m.role}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
