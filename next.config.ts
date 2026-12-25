import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      // The Planning Framework page was removed (owner decision, Oct 22, 2026).
      { source: "/planning", destination: "/", permanent: true },
      // Folded into The Plan (docs/10-content-v2.md, "Redirects"), then onto its story pages when
      // The Plan was split (Nov 19, 2026), then onto Our Vision when those pages were retired
      // (Dec 14, 2026). Browsers keep any #section on the old link; components/vision/OldPlanLinks.tsx
      // maps ids that changed. Old /plan#… links are forwarded in components/plan/MovedSections.tsx.
      { source: "/connected-community", destination: "/vision#healthcare", permanent: true },
      { source: "/chelan", destination: "/vision#why-chelan", permanent: true },
      // Temporary (307): Andy and the owner may still change where these land.
      { source: "/plan/neighborhoods", destination: "/vision", permanent: false },
      { source: "/plan/village-and-chelan", destination: "/vision", permanent: false },
      // The story pages' first addresses, before they were renamed (owner decision, Nov 22, 2026).
      { source: "/plan/living-and-care", destination: "/vision", permanent: true },
      { source: "/plan/village-and-outdoors", destination: "/vision", permanent: true },
      // How Can I Participate? became Contact (owner decision, Dec 24, 2026). Browsers keep #update-list.
      { source: "/participate", destination: "/contact", permanent: false },
      // No districts index page: the header's The Plan menu (was "Districts") lists the ten pages
      // (owner decision, Oct 28, 2026); /plan is the district map.
      { source: "/districts", destination: "/plan", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
