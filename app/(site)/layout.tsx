import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { resolveBookDemoUrl } from "@/lib/site-cta";
import { getIndustryNavList, getSiteSettings } from "@/lib/strapi";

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
      <SiteHeader
        industryNavList={industryNavList}
        bookDemoUrl={resolveBookDemoUrl(settings?.bookDemoUrl)}
      />
      {children}
      <SiteFooter industryNavList={industryNavList} />
    </>
  );
}
