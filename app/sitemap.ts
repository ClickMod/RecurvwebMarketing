import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { SITE_URL } from "@/lib/site";
import { isPlatformHost } from "@/lib/platform/hosts";
import { PLATFORM_INDEXABLE_PATHS, platformCanonical } from "@/lib/platform/seo";
import {
  BLOG_LISTING_PAGE_SIZE,
  getAllBlogSlugs,
  getAllIndustrySlugs,
} from "@/lib/strapi";

/**
 * Sitemap for indexable public pages only.
 * Host decides whether this is recurv.tech or platform.recurv.tech.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const host = (await headers()).get("x-forwarded-host") ?? (await headers()).get("host");
  const buildTime = new Date();

  if (isPlatformHost(host)) {
    return PLATFORM_INDEXABLE_PATHS.map((path, index) => ({
      url: platformCanonical(path),
      lastModified: buildTime,
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority: path === "/" ? 1 : index < 7 ? 0.8 : 0.7,
    }));
  }

  const [blogSlugs, industrySlugs] = await Promise.all([
    getAllBlogSlugs().catch(() => []),
    getAllIndustrySlugs().catch(() => []),
  ]);

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: buildTime,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: buildTime,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/industries`,
      lastModified: buildTime,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contactus`,
      lastModified: buildTime,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/demo`,
      lastModified: buildTime,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/api-docs`,
      lastModified: buildTime,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const blogPageCount = Math.ceil(blogSlugs.length / BLOG_LISTING_PAGE_SIZE);
  const blogListingPages: MetadataRoute.Sitemap = Array.from(
    { length: Math.max(0, blogPageCount - 1) },
    (_, index) => ({
      url: `${SITE_URL}/blog?page=${index + 2}`,
      lastModified: buildTime,
      changeFrequency: "weekly" as const,
      priority: 0.5,
    }),
  );

  const blogPages: MetadataRoute.Sitemap = blogSlugs.map(({ slug, updatedAt }) => ({
    url: `${SITE_URL}/blog/${slug}`,
    lastModified: new Date(updatedAt),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const industryPages: MetadataRoute.Sitemap = industrySlugs.map(({ slug, updatedAt }) => ({
    url: `${SITE_URL}/industries/${slug}`,
    lastModified: new Date(updatedAt),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticPages, ...blogListingPages, ...blogPages, ...industryPages];
}