export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://flipcalc.vercel.app/sitemap.xml",
    host: "https://flipcalc.vercel.app",
  };
}
