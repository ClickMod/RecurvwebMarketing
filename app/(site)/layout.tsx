import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { resolveBookDemoUrl } from "@/lib/site-cta";
import { SITE_LOGO, SITE_NAME, SITE_URL } from "@/lib/site";
import { getIndustryNavList, getSiteSettings } from "@/lib/strapi";

const gaId = process.env.NEXT_PUBLIC_GA_ID;

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}${SITE_LOGO}`,
};

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [industryNavList, settings] = await Promise.all([
    getIndustryNavList().catch(() => []),
    getSiteSettings().catch(() => null),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader
        industryNavList={industryNavList}
        bookDemoUrl={resolveBookDemoUrl(settings?.bookDemoUrl)}
      />
      {children}
      <SiteFooter industryNavList={industryNavList} />
      {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
    </>
  );
}
