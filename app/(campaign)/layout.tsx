import { notFound } from "next/navigation";
import { CampaignFooter } from "@/components/campaign/CampaignFooter";
import { CampaignHeader } from "@/components/campaign/CampaignHeader";
import { CampaignProvider } from "@/components/campaign/CampaignProvider";
import { resolveBookDemoUrl } from "@/lib/site-cta";
import { getCampaignPage, getSiteSettings } from "@/lib/strapi";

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
      <CampaignHeader label={page.headerCtaLabel?.trim() || "Book a demo"} />
      {children}
      <CampaignFooter />
    </CampaignProvider>
  );
}
