import { marketplaces } from "@/lib/marketplaces";

const BASE = "https://flipcalc-chi.vercel.app";
const LAST_MODIFIED = new Date("2026-12-15");

export default function sitemap() {
  const staticRoutes = [
    { path: "/", changeFrequency: "weekly", priority: 1.0 },
    { path: "/tools", changeFrequency: "weekly", priority: 0.8 },
    { path: "/about", changeFrequency: "monthly", priority: 0.5 },
    { path: "/compare-fees", changeFrequency: "monthly", priority: 0.9 },
    { path: "/guides", changeFrequency: "weekly", priority: 0.7 },
    { path: "/guides/ebay-fees", changeFrequency: "monthly", priority: 0.7 },
    {
      path: "/guides/reseller-fees-compared",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      path: "/guides/how-to-price-a-flip",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    { path: "/emi-calculator", changeFrequency: "monthly", priority: 0.8 },
    { path: "/sip-calculator", changeFrequency: "monthly", priority: 0.8 },
    { path: "/gst-calculator", changeFrequency: "monthly", priority: 0.8 },
    {
      path: "/percentage-calculator",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      path: "/youtube-title-checker",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      path: "/discord-timestamp-generator",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      path: "/image-compressor",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    { path: "/json-formatter", changeFrequency: "monthly", priority: 0.8 },
  ];

  const feeRoutes = marketplaces.map((m) => ({
    path: `/fee-calculator/${m.slug}`,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  return [...staticRoutes, ...feeRoutes].map((route) => ({
    url: `${BASE}${route.path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
