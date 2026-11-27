import { siteConfig } from "@/config/site";
import { FaXTwitter } from "react-icons/fa6";
import { LuGithub, LuLinkedin, LuMail } from "react-icons/lu";
import { RiTelegram2Line } from "react-icons/ri";

const CONTACT_LINKS = [
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    icon: LuMail,
  },
  {
    label: "Github",
    value: "nainghtetlinn",
    href: siteConfig.github,
    icon: LuGithub,
  },
  {
    label: "X",
    value: "naingdev",
    href: siteConfig.twitter,
    icon: FaXTwitter,
  },
  {
    label: "LinkedIn",
    value: "naingdev",
    href: siteConfig.linkedin,
    icon: LuLinkedin,
  },
  {
    label: "Telegram",
    value: "naing_hl",
    href: siteConfig.telegram,
    icon: RiTelegram2Line,
  },
];

export const Contacts = () => {
  return (
    <section className="pb-6">
      <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {CONTACT_LINKS.map(({ label, value, href, icon: Icon }) => (
          <li key={label} className="flex">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 md:gap-6"
            >
              <Icon className="size-6 md:size-7" aria-hidden="true" />
              <div className="flex flex-col">
                <span className="font-sans text-base font-medium md:text-lg lg:text-xl xl:text-2xl">
                  {label}
                </span>
                <span className="text-muted-foreground font-mono underline">
                  {value}
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};
