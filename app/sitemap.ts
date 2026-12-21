import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { SERVICE_DETAILS } from "@/lib/services-data";
import { INDUSTRY_DETAILS } from "@/lib/industries-data";
import { CITY_PAGES, COUNTRY_PAGES, INDIA_SUBPAGES } from "@/lib/locations-data";
import { CASE_STUDIES } from "@/lib/case-studies-data";
import { BLOG_POSTS } from "@/lib/blog-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE.url.replace(/\/+$/, "");
  const siteUpdated = new Date("2026-12-21T00:00:00.000Z");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: siteUpdated, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/about`, lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/services`, lastModified: siteUpdated, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/industries`, lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/case-studies`, lastModified: siteUpdated, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/portfolio`, lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/projects`, lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/process`, lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/gallery`, lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/blog`, lastModified: siteUpdated, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/faqs`, lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/privacy-policy`, lastModified: siteUpdated, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/terms-and-conditions`, lastModified: siteUpdated, changeFrequency: "yearly", priority: 0.3 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICE_DETAILS.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: siteUpdated,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const industryRoutes: MetadataRoute.Sitemap = INDUSTRY_DETAILS.map((i) => ({
    url: `${baseUrl}/industries/${i.slug}`,
    lastModified: siteUpdated,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const countryRoutes: MetadataRoute.Sitemap = COUNTRY_PAGES.map((c) => ({
    url: `${baseUrl}/${c.slug}`,
    lastModified: siteUpdated,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const indiaSubRoutes: MetadataRoute.Sitemap = INDIA_SUBPAGES.map((p) => ({
    url: `${baseUrl}/india/${p.slug}`,
    lastModified: siteUpdated,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const cityRoutes: MetadataRoute.Sitemap = CITY_PAGES.map((city) => ({
    url: `${baseUrl}/locations/${city.slug}`,
    lastModified: siteUpdated,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const caseStudyRoutes: MetadataRoute.Sitemap = CASE_STUDIES.map((cs) => ({
    url: `${baseUrl}/case-studies/${cs.slug}`,
    lastModified: siteUpdated,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...industryRoutes,
    ...countryRoutes,
    ...indiaSubRoutes,
    ...cityRoutes,
    ...caseStudyRoutes,
    ...blogRoutes,
  ];
}
