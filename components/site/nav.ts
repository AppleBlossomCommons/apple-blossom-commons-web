// Navigation and footer from docs/10-content-v2.md, "Navigation and footer", with the About Us
// changes from docs/12-about-us-content.md, section 1.
// Dec 14, 2026 (Andy's feedback): "Our Vision" (/vision) leads, holding what was on Home below the
// hero and the story parts of the old Plan pages. "Districts" was renamed "The Plan": it opens a
// menu of the ten district pages, with the district map on /plan above them. The old "The Plan"
// menu of three pages (Overview, Neighborhoods for a lifetime, The Village and Chelan) is gone.
export const mainNav = [
  { href: "/vision", label: "Our Vision" },
  { href: "/plan", label: "The Plan", menu: "districts" },
  { href: "/tour", label: "Site Tour" },
  { href: "/participate", label: "How Can I Participate?" },
  { href: "/about", label: "About Us" },
  // Research Library joined the main nav (owner decision, Nov 22, 2026; supersedes docs/15, section 2).
  { href: "/research", label: "Research" },
] as const;

export const partnerLink = { href: "/partners", label: "Partner with Us" } as const;

export const whyChelanLink = { href: "/why-chelan", label: "Why Chelan?" } as const;

export const footerColumns = [
  {
    title: "Explore",
    items: [
      { href: "/vision", label: "Our Vision" },
      { href: "/plan", label: "The Plan" },
      { href: "/tour", label: "Site Tour" },
    ],
  },
  {
    title: "Get involved",
    items: [
      { href: "/participate", label: "How Can I Participate?" },
      { href: "/participate#update-list", label: "Join the update list" },
      { href: "/participate#faqs", label: "FAQs" },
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
    title: "Connect",
    items: [
      partnerLink,
      // For potential partners (owner, Dec 22, 2026). Not in the header, which is full at 1300px.
      whyChelanLink,
      { href: "/contact", label: "Contact" },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
] as const;
