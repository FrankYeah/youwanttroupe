import type { Metadata } from "next";
import { allTagsIntro } from "@/content/categories";
import { WorksIndex } from "@/components/works/WorksIndex";

export const metadata: Metadata = {
  title: "慾望作品",
  description: `慾望劇團的原創作品、多元展演、戲劇培育與劇團品牌。${allTagsIntro}`,
  alternates: { canonical: "/works/" },
};

export default function WorksPage() {
  return <WorksIndex />;
}
