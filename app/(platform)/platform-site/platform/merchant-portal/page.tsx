import type { Metadata } from "next";
import { PlatformJsonLd } from "@/components/platform/JsonLd";
import { MerchantPortalScreens, MerchantPortalVisual } from "@/components/platform/illustrations";
import { CalendarCheckIcon, FileIcon, LayoutIcon } from "@/components/platform/icons";
import {
  BenefitGrid,
  FinalCta,
  PartsList,
  PlatformSection,
  RelatedPages,
  SectionHeading,
  SplitHero,
} from "@/components/platform/sections";
import { PLATFORM_SEO, platformMetadata } from "@/lib/platform/seo";

export const metadata: Metadata = platformMetadata(PLATFORM_SEO.merchantPortal);

export default function MerchantPortalPage() {
  return (
    <>
      <PlatformJsonLd page={PLATFORM_SEO.merchantPortal} />
      <SplitHero
        eyebrow="PLATFORM  /  MERCHANT PORTAL"
        title="Give every business customer its own payments portal,"
        accent="under your brand."
        body="The Recurv merchant portal is where your business customers run their recurring billing. They set up plans and customers, watch collections, send invoices and see payouts. They see your name on every screen they use, so the service comes directly from you."
        chips={["PLANS", "CUSTOMERS", "COLLECTIONS", "INVOICES", "PAYOUTS"]}
        visual={<MerchantPortalVisual />}
      />
      <PlatformSection>
        <MerchantPortalScreens />
      </PlatformSection>
      <PlatformSection>
        <SectionHeading
          eyebrow="HOW IT WORKS"
          title="What can a merchant do in"
          accent="the Recurv merchant portal?"
          intro="A merchant runs every part of recurring billing from the portal."
        />
        <PartsList
          items={[
            {
              n: "01",
              icon: <LayoutIcon />,
              title: "Everyday billing",
              bullets: [
                "Set up plans, customers and billing cycles",
                "Send sign-up links by WhatsApp, SMS and email",
                "Upload customers and collections in batches",
                "Watch collections, failed payments and alerts on a dashboard",
                "See revenue insights and reports",
                "See settlements, statements and payouts",
                "Add users, and get help from training content and FAQs",
              ],
            },
            {
              n: "02",
              icon: <FileIcon />,
              title: "Flexible billing and invoicing",
              body: "Merchants bill the way their business works. Recurv supports fixed, variable, and fixed-plus-variable amounts, once-off charges, payment plans, and bulk or scheduled price increases. Recurv sends branded invoices automatically by email and WhatsApp.",
            },
            {
              n: "03",
              icon: <CalendarCheckIcon />,
              title: "Retries that work around weekends and public holidays",
              body: "When a payment fails, a merchant can retry it from the portal. Recurv moves the new date past weekends and public holidays, with the right lead time for each payment type.",
            },
          ]}
        />
      </PlatformSection>
      <PlatformSection>
        <SectionHeading
          eyebrow="USE CASES"
          title="Which merchants is"
          accent="the Recurv merchant portal for?"
          intro="The same portal works for merchants of every size."
        />
        <BenefitGrid
          items={[
            { kicker: "SMALL", title: "A dance studio", body: "Sends sign-up links to new members, and collects fees every month with no paperwork." },
            { kicker: "MEDIUM", title: "A private school", body: "Runs payment plans for each family, and sends invoices automatically." },
            { kicker: "ENTERPRISE", title: "A service company", body: "Uploads thousands of variable amounts each month, and links the portal to its own systems through the API." },
          ]}
        />
      </PlatformSection>
      <RelatedPages
        links={[
          { href: "/platform/consumer-channels", label: "Consumer sign-up and channels →" },
          { href: "/platform/api", label: "API and MCP →" },
        ]}
      />
      <FinalCta
        title="See what your business customers"
        accent="would get."
        body="Book an online demo. We show you the merchant portal as a merchant sees it."
      />
    </>
  );
}
