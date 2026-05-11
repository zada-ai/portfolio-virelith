export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/admin",
    },
    sitemap: "https://portfolio-virelith.vercel.app/sitemap.xml",
  };
}
