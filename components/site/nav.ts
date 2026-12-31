// Navigation and footer from docs/10-content-v2.md, "Navigation and footer", with the About Us
// changes from docs/12-about-us-content.md, section 1.
// Dec 14, 2026 (Andy's feedback): "Our Vision" (/vision) leads, holding what was on Home below the
// hero and the story parts of the old Plan pages. "Districts" was renamed "The Plan": it opens a
// menu of the ten district pages, with the district map on /plan above them. The old "The Plan"
// menu of three pages (Overview, Neighborhoods for a lifetime, The Village and Chelan) is gone.
export const whyChelanLink = { href: "/why-chelan", label: "Why Chelan?" } as const;

// Order (owner, Dec 28, 2026): the idea, the place, the plan, the land, the evidence, the people, then
// getting in touch. Why Chelan? joined the header, and Research moved ahead of About Us.
export const mainNav = [
  { href: "/vision", label: "Our Vision" },
  whyChelanLink,
  { href: "/plan", label: "The Plan", menu: "districts" },
  { href: "/tour", label: "Site Tour" },
  // Research Library joined the main nav (owner decision, Nov 22, 2026; supersedes docs/15, section 2).
  { href: "/research", label: "Research" },
  { href: "/about", label: "About Us" },
  // Replaced How Can I Participate? (owner decision, Dec 24, 2026).
  { href: "/contact", label: "Contact" },
] as const;

export const partnerLink = { href: "/partners", label: "Partner with Us" } as const;

export const footerColumns = [
  {
    title: "Explore",
    items: [
      { href: "/vision", label: "Our Vision" },
      whyChelanLink,
      { href: "/plan", label: "The Plan" },
      { href: "/tour", label: "Site Tour" },
    ],
  },
  {
    title: "Get involved",
    items: [
      partnerLink,
      { href: "/contact", label: "Contact" },
      { href: "/contact#update-list", label: "Join the update list" },
    ],
  },
  {
    title: "About",
    items: [
      { href: "/about", label: "About Us" },
      { href: "/research", label: "Research Library" },
    ],
  },
  {
    title: "Legal",
    items: [
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
] as const;
