import { NavItemFooter } from "@/types";
import { NavItem } from "@/types";

const links = {
  twitter: "",
  linkedin: "",
  authorsWebsite: "",
};

export const siteConfig = {
  name: "Passukuru",
  description: "",
  links,
  url: process.env.NEXT_PUBLIC_APP_URL || "",
  author: "Passukuru",
  keywords: ["SaaS", "Next.js", "Passukuru"],
  navItems: [
    // {
    //   title: "About",
    //   href: "/about",
    // },
    // {
    //   title: "Features",
    //   href: "/features",
    // },
    // {
    //   title: "FAQ",
    //   href: "/faq",
    // },
  ] satisfies NavItem[],
  navItemsMobile: [],
  navItemsFooter: [
    {
      title: "Company",
      items: [
        {
          title: "About",
          href: "/about",
          external: false,
        },
        {
          title: "Terms",
          href: "/tos",
          external: false,
        },
      ],
    },
    {
      title: "Support",
      items: [
        {
          title: "FAQ",
          href: "/faq",
          external: false,
        },
        {
          title: "Contact",
          href: "/contact",
          external: false,
        },
      ],
    },
  ] satisfies NavItemFooter[],
};
