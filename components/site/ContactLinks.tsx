import { contact } from "@/content/site";
import { IconFacebook, IconInstagram, IconMail, IconPhone, IconYoutube } from "./icons";

const tel = `tel:${contact.phone.replace(/-/g, "")}`;

/** 電話與信箱做成大字連結：手機上一按就能撥號、寄信（舊站的電話與信箱都不能點） */
export function ContactLinks({ size = "lg" }: { size?: "lg" | "xl" }) {
  const big = size === "xl" ? "text-[clamp(1.6rem,4.2vw,2.75rem)]" : "text-[clamp(1.35rem,3vw,2rem)]";
  return (
    <div className="space-y-3">
      <a href={tel} className={`flex items-center gap-4 font-num ${big} font-bold tracking-wide hover:text-peach`}>
        <IconPhone className="size-[0.8em] shrink-0 text-flame" />
        {contact.phone}
      </a>
      <a href={`mailto:${contact.email}`} className={`flex items-center gap-4 font-num ${big} font-bold tracking-wide break-all hover:text-peach`}>
        <IconMail className="size-[0.8em] shrink-0 text-flame" />
        {contact.email}
      </a>
    </div>
  );
}

export function SocialLinks() {
  const items = [
    { href: contact.facebook, label: "Facebook 粉絲專頁", Icon: IconFacebook },
    { href: contact.instagram, label: "Instagram", Icon: IconInstagram },
    { href: contact.youtube, label: "YouTube 頻道", Icon: IconYoutube },
  ];
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-3">
      {items.map(({ href, label, Icon }) => (
        <li key={href}>
          <a href={href} target="_blank" rel="noopener" className="flex items-center gap-2 text-base font-bold hover:text-peach">
            <Icon className="size-6" />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
