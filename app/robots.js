export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://flipcalc-chi.vercel.app/sitemap.xml",
    host: "https://flipcalc-chi.vercel.app",
  };
}
