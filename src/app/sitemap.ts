import type { MetadataRoute } from "next";
import { NCR_CITIES } from "@/data/ncrData";
import { WORKERS } from "@/data/marketplace";
import { BLOG_POSTS } from "@/data/blogs";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://workersathi.com";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/workers",
    "/materials",
    "/services",
    "/rentals",
    "/blogs",
    "/how-it-works",
    "/for-dealers",
    "/founder",
    "/contact",
    "/privacy-policy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/blogs" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : 0.85,
  }));

  const cityRoutes: MetadataRoute.Sitemap = NCR_CITIES.map((city) => ({
    url: `${baseUrl}/ncr/${city.slug}`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.9,
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blogs/${post.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const workerRoutes: MetadataRoute.Sitemap = WORKERS.map((worker) => ({
    url: `${baseUrl}/workers/${worker.id}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  return [...staticRoutes, ...cityRoutes, ...blogRoutes, ...workerRoutes];
}
