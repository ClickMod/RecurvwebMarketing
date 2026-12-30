import { notFound } from "next/navigation";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { CampaignFooter } from "@/components/campaign/CampaignFooter";
import { CampaignHeader } from "@/components/campaign/CampaignHeader";
import { CampaignProvider } from "@/components/campaign/CampaignProvider";
import { resolveBookDemoUrl } from "@/lib/site-cta";
import { SITE_LOGO, SITE_NAME, SITE_URL } from "@/lib/site";
import { getCampaignPage, getSiteSettings } from "@/lib/strapi";

const gaId = process.env.NEXT_PUBLIC_GA_ID;

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}${SITE_LOGO}`,
};

export default async function CampaignLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [page, settings] = await Promise.all([
    getCampaignPage(),
    getSiteSettings().catch(() => null),
  ]);
  if (!page) notFound();

  return (
    <CampaignProvider
      bookDemoUrl={resolveBookDemoUrl(settings?.bookDemoUrl)}
      fullDemoUrl={page.fullDemoUrl}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <CampaignHeader label={page.headerCtaLabel?.trim() || "Book a demo"} />
      {children}
      <CampaignFooter />
      {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
    </CampaignProvider>
  );
}
