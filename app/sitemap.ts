import type { MetadataRoute } from "next";
import { categories } from "@/content/categories";
import { allWorks, workHref } from "@/lib/works";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/about/", "/team/", "/works/", "/contact/", ...categories.map((c) => `/works/${c.key}/`), ...allWorks.map(workHref)];
  return pages.map((p) => ({ url: `${SITE_URL}${p}` }));
}
