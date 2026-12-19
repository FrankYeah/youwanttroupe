import type { Metadata } from "next";
import { contact } from "@/content/site";
import { PageTitle } from "@/components/ui/PageTitle";
import { ContactLinks, SocialLinks } from "@/components/site/ContactLinks";
import { IconPin } from "@/components/site/icons";
import { Bi } from "@/components/ui/Bi";

export const metadata: Metadata = {
  title: "聯絡慾望",
  description: `慾望劇團 You Want Troupe，基隆市在地舞台劇表演劇團。電話 ${contact.phone}，Email ${contact.email}。`,
  alternates: { canonical: "/contact/" },
};

const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`;

export default function ContactPage() {
  return (
    <>
      <PageTitle title="聯絡慾望" en="Contact">
        <p>基隆市在地舞台劇表演劇團。演出邀約、課程合作，歡迎來電或來信。</p>
      </PageTitle>

      <section className="wrap grid gap-14 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-7">
          <ContactLinks size="xl" />
          <div className="border-t border-line pt-8">
            <SocialLinks />
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="border-l-4 border-flame pl-6">
            <p className="font-display text-xl font-black">
              <Bi zh="慾望劇團 You Want Troupe" en="You Want Troupe" />
            </p>
            <p className="mt-3 flex gap-3 text-lg leading-relaxed">
              <IconPin className="mt-1.5 size-5 shrink-0 text-flame" />
              {contact.address}
            </p>
            <a href={mapUrl} target="_blank" rel="noopener" className="text-link mt-4 inline-block font-bold">
              在 Google 地圖開啟
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
