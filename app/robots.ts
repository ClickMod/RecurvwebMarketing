import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { SITE_URL } from "@/lib/site";
import { isPlatformHost, isPlatformStagingHost, PLATFORM_URL } from "@/lib/platform/hosts";
import { getAllLegalPageSlugs } from "@/lib/strapi";

/**
 * Allows crawling of public pages; blocks noindex routes.
 * Host decides whether this is recurv.tech or platform.recurv.tech.
 */
export default async function robots(): Promise<MetadataRoute.Robots> {
  const headerStore = await headers();
  const host = headerStore.get("x-forwarded-host") ?? headerStore.get("host");

  if (isPlatformStagingHost(host)) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  if (isPlatformHost(host)) {
    return {
      rules: {
        userAgent: "*",
        allow: "/",
        disallow: ["/platform-overview/thank-you", "/book-a-demo/thank-you"],
      },
      sitemap: `${PLATFORM_URL}/sitemap.xml`,
    };
  }

  const legalSlugs = await getAllLegalPageSlugs().catch(() => []);

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/thank-you",
        "/start",
        "/platform-site",
        ...legalSlugs.map(({ slug }) => `/${slug}`),
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
