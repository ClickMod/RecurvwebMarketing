import type { Metadata } from "next";
import { capabilityLinks, SolutionPage } from "@/components/platform/SolutionPage";
import { PLATFORM_SEO, platformMetadata } from "@/lib/platform/seo";

export const metadata: Metadata = platformMetadata(PLATFORM_SEO.banks);

export default function BanksPage() {
  return (
    <SolutionPage
      seo={PLATFORM_SEO.banks}
      eyebrow="SOLUTIONS  /  BANKS"
      title="Earn more from your business banking customers,"
      accent="with recurring payments under your brand"
      body="Recurv is a white label recurring payments platform built for banks. Your bank provides billing, collections and reconciliation directly to its business customers, under your own brand. You earn fees you set yourself, and your business customers have one more reason to bank with you."
      problemTitle="Where does a bank lose"
      problemAccent="business customers today?"
      problems={[
        { n: "01", title: "Business customers use outside collection tools", body: "Many businesses collect monthly payments through a separate provider. The relationship, and the data, sit outside the bank." },
        { n: "02", title: "Fee income leaves the bank", body: "The fees for collections, payouts and messages go to that outside provider." },
        { n: "03", title: "The bank becomes only the account", body: "When billing runs elsewhere, the bank is easy to replace." },
      ]}
      benefitTitle="What does Recurv do"
      benefitAccent="for a bank?"
      benefits={[
        { n: "01", title: "New fee income that you set", body: "Configurable fees let you charge your business customers for each transaction, payout and message: a flat fee, a percentage or tiered pricing." },
        { n: "02", title: "Business customers who stay", body: "Your bank provides the service directly, not an outside provider. When a business runs its daily billing and collections on your platform, it has every reason to stay with you." },
        { n: "03", title: "More products sold to the same customers", body: "You see each business's collections and payouts every day. Your teams get more chances to offer accounts, credit and other products." },
      ]}
      offerTitle="What can your bank offer"
      offerAccent="its business customers?"
      offers={[
        { n: "01", title: "Back office and accounting", body: "Your teams onboard merchants, set fees, and reconcile every payment with double-entry accounting.", ...capabilityLinks.backOffice },
        { n: "02", title: "Merchant portal", body: "Each business customer gets its own portal under your bank's brand.", ...capabilityLinks.portalBanks },
        { n: "03", title: "Consumer sign-up and channels", body: "Their customers approve a digital mandate online with a one-time PIN, and get reminders on WhatsApp, SMS and email.", ...capabilityLinks.channels },
        { n: "04", title: "API and MCP", body: "Business customers connect their own systems. Full API today, with an MCP layer delivered as part of your installation.", ...capabilityLinks.api },
      ]}
      fitTitle="How does Recurv fit"
      fitAccent="your bank?"
      steps={[
        { n: "STEP 01", title: "We integrate it", body: "We integrate Recurv with your payment systems from your integration documents." },
        { n: "STEP 02", title: "We brand it", body: "Recurv is fully branded as your own product when we install it, in your preferred cloud or your own data centre." },
        { n: "STEP 03", title: "You offer it", body: "Your bank offers recurring payments to its business customers, as its own service." },
      ]}
      ctaTitle="See what Recurv can do"
      ctaAccent="for your bank"
      ctaBody="Book an online demo. We show you the platform as your business customers would use it."
    />
  );
}
