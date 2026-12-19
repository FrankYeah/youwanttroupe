import Link from "next/link";
import { nav } from "./nav";
import { contact } from "@/content/site";
import { IconFacebook, IconInstagram, IconYoutube } from "./icons";
import { withBase } from "@/lib/site";
import { Bi } from "@/components/ui/Bi";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-line bg-plate-2 lg:mt-32">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-5">
          <img src={withBase("/logo.png")} alt="慾望劇團" width={480} height={334} className="h-14 w-auto" />
          <p className="mt-5 max-w-sm font-display text-lg font-bold leading-relaxed">用戲劇拉近人與人之間的距離，並傳遞愛與感動。</p>
          <p className="mt-2 text-sm text-ash">2004 年成立於基隆的現代戲劇劇團</p>
        </div>

        <nav aria-label="頁尾選單" className="md:col-span-3">
          <ul className="space-y-2 text-base">
            <li>
              <Link href="/" className="hover:text-peach">
                首頁
              </Link>
            </li>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-peach">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-2 text-base md:col-span-4">
          <p>
            <a href={`tel:${contact.phone.replace(/-/g, "")}`} className="hover:text-peach">
              {contact.phone}
            </a>
          </p>
          <p>
            <a href={`mailto:${contact.email}`} className="break-all hover:text-peach">
              {contact.email}
            </a>
          </p>
          <p className="text-ash">{contact.address}</p>
          <div className="flex gap-5 pt-3">
            <a href={contact.facebook} target="_blank" rel="noopener" aria-label="Facebook 粉絲專頁" className="hover:text-peach">
              <IconFacebook className="size-6" />
            </a>
            <a href={contact.instagram} target="_blank" rel="noopener" aria-label="Instagram" className="hover:text-peach">
              <IconInstagram className="size-6" />
            </a>
            <a href={contact.youtube} target="_blank" rel="noopener" aria-label="YouTube 頻道" className="hover:text-peach">
              <IconYoutube className="size-6" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-7xl px-4 py-5 font-num text-sm tracking-wide text-ash sm:px-6 lg:px-8">© {year} <Bi zh="慾望劇團 You Want Troupe" en="You Want Troupe" />
        </p>
      </div>
    </footer>
  );
}
