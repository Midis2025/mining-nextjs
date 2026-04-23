import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://miningdiscovery.com";

  // List of main static routes
  const routes = [
    "",
    "/about-us",
    "/contact",
    "/submit-news",
    "/services",
    "/ceo-profiles",
    "/company-profiles",
    "/newsletter",
    "/magazine",
    "/news"
  ];

  const sitemapEntries: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/news" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  return sitemapEntries;
}
