import { MetadataRoute } from "next";
import { getNewsArticles } from "@/services/api/news";
import { getMagazines } from "@/services/api/magazines";
import { getPostNewsletters } from "@/services/api/newsletters";
import { getCompanyProfiles } from "@/services/api/company-profiles";
import { getCeoProfiles } from "@/services/api/ceo-profiles";
import { services } from "@/config/content/services";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://www.miningdiscovery.com";

  // List of main static routes
  const staticRoutes = [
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

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/news" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  try {
    // Fetch dynamic content
    const [
      newsArticles,
      magazines,
      newsletters,
      companyProfiles,
      ceoProfiles,
    ] = await Promise.all([
      getNewsArticles(500),
      getMagazines(100),
      getPostNewsletters(undefined, 100),
      getCompanyProfiles(100),
      getCeoProfiles(100),
    ]);

    const newsEntries: MetadataRoute.Sitemap = newsArticles.map((article) => ({
      url: `${baseUrl}/news/${article.slug}`,
      lastModified: new Date(article.date || new Date()),
      changeFrequency: "monthly",
      priority: 0.6,
    }));

    const magazineEntries: MetadataRoute.Sitemap = magazines.map((mag) => ({
      url: `${baseUrl}/magazine/${mag.documentId}`,
      lastModified: new Date(mag.publishDate || new Date()),
      changeFrequency: "monthly",
      priority: 0.6,
    }));

    const newsletterEntries: MetadataRoute.Sitemap = newsletters.map((newsletter) => ({
      url: `${baseUrl}/newsletter/${newsletter.documentId}`,
      lastModified: new Date(newsletter.date || new Date()),
      changeFrequency: "monthly",
      priority: 0.6,
    }));

    const companyEntries: MetadataRoute.Sitemap = companyProfiles.map((company) => ({
      url: `${baseUrl}/company-profiles/${company.documentId}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    }));

    const ceoEntries: MetadataRoute.Sitemap = ceoProfiles.map((ceo) => ({
      url: `${baseUrl}/ceo-profiles/${ceo.documentId}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    }));

    const serviceEntries: MetadataRoute.Sitemap = services.map((service) => ({
      url: `${baseUrl}/services/${service.id}`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.7,
    }));

    return [
      ...staticEntries,
      ...serviceEntries,
      ...newsEntries,
      ...magazineEntries,
      ...newsletterEntries,
      ...companyEntries,
      ...ceoEntries,
    ];
  } catch (error) {
    console.error("Error generating sitemap:", error);
    return staticEntries; // Fallback to static if API fails
  }
}
