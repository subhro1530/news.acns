const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://news.acns.me";

export default function sitemap() {
  const routes = ["", "/categories", "/submit"].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: route === "" ? "hourly" : "daily",
    priority: route === "" ? 1.0 : 0.8,
  }));

  return routes;
}
