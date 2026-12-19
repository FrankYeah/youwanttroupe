import type { Metadata } from "next";
import { intro, keyVisuals, timeline } from "@/content/site";
import { PageTitle, SectionTitle } from "@/components/ui/PageTitle";
import { Picture } from "@/components/ui/Picture";
import { Timeline } from "@/components/site/Timeline";
import { Glossed } from "@/components/ui/Glossed";

export const metadata: Metadata = {
  title: "關於慾望",
  description: intro[0],
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      <PageTitle title="關於慾望" en="About" />

      <section className="wrap grid gap-12 lg:grid-cols-12">
        <div className="space-y-6 text-lg leading-[1.95] lg:col-span-6">
          {intro.map((p) => (
            <p key={p}>
              <Glossed text={p} />
            </p>
          ))}
        </div>
        {/* 舊站首頁的兩張主視覺拼貼（圖裡已經有標語與 logo） */}
        <div className="space-y-4 lg:col-span-6">
          {keyVisuals.map((img, i) => (
            <Picture
              key={img.src}
              img={img}
              alt={i === 0 ? "慾望劇團主視覺：用戲劇拉近人與人之間的距離" : "慾望劇團演出劇照拼貼"}
              sizes="(min-width: 1024px) 46vw, 92vw"
              priority={i === 0}
              className="w-full"
            />
          ))}
        </div>
      </section>

      <section className="wrap mt-24 lg:mt-32" aria-labelledby="timeline">
        <SectionTitle id="timeline" title="慾望年表" en="Since 2004" />
        <div className="mt-8">
          <Timeline entries={timeline} />
        </div>
      </section>
    </>
  );
}
