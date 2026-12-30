import type { Metadata } from "next";
import { capabilityLinks, SolutionPage } from "@/components/platform/SolutionPage";
import { PLATFORM_SEO, platformMetadata } from "@/lib/platform/seo";

export const metadata: Metadata = platformMetadata(PLATFORM_SEO.mobileMoney);

export default function MobileMoneyPage() {
  return (
    <SolutionPage
      seo={PLATFORM_SEO.mobileMoney}
      eyebrow="SOLUTIONS  /  MOBILE MONEY OPERATORS"
      title="Turn one-off wallet payments into recurring collections,"
      accent="under your brand"
      body="Recurv is a white label recurring payments platform built for mobile money operators. We integrate Recurv with your mobile money platform from your integration documents. You then provide recurring collections directly to your merchants, and your wallet users pay them every month from their wallets."
      problemTitle="Where does a mobile money operator"
      problemAccent="miss out today?"
      problems={[
        { n: "01", title: "Wallets are used for one-off payments", body: "Most wallet payments are single transfers, not monthly payments." },
        { n: "02", title: "Merchants collect regular payments elsewhere", body: "Subscriptions, fees and instalments go through other channels." },
        { n: "03", title: "Merchants have little reason to stay", body: "Without billing tools, a merchant can move to another provider easily." },
      ]}
      benefitTitle="What can Recurv do"
      benefitAccent="for a mobile money operator?"
      benefits={[
        { n: "01", title: "New revenue from recurring collections", body: "Configurable fees let you charge for each transaction, payout and message." },
        { n: "02", title: "Merchants who stay", body: "You provide billing and collections directly to your merchants. When their monthly billing runs on your platform, they have every reason to stay." },
        { n: "03", title: "More wallet activity", body: "Every recurring payment is one more reason for a wallet user to use the wallet every month." },
      ]}
      offerTitle="What can you offer"
      offerAccent="your merchants?"
      offers={[
        { n: "01", title: "Back office and accounting", body: "Onboard merchants, set fees, settle and reconcile, and pay out automatically.", ...capabilityLinks.backOffice },
        { n: "02", title: "Merchant portal", body: "Each merchant gets its own portal for plans, collections, invoices and payouts.", ...capabilityLinks.portalMerchants },
        { n: "03", title: "Consumer sign-up and channels", body: "Sign-up links and messages on WhatsApp, SMS and email.", ...capabilityLinks.channels },
        { n: "04", title: "API and MCP", body: "Merchants connect their own systems. Full API today, with an MCP layer delivered as part of your installation.", ...capabilityLinks.api },
      ]}
      fitTitle="How does Recurv fit"
      fitAccent="your mobile money platform?"
      steps={[
        { n: "STEP 01", title: "We integrate it", body: "We integrate Recurv with your mobile money platform from your integration documents." },
        { n: "STEP 02", title: "We brand it", body: "Recurv is fully branded as your own product when we install it, in your preferred cloud or your own data centre." },
        { n: "STEP 03", title: "You offer it", body: "You offer recurring collections to your merchants as your own service." },
      ]}
      ctaTitle="See what Recurv can do"
      ctaAccent="for your wallets"
      ctaBody="Book an online demo. We show you the platform and how it connects to your mobile money platform."
    />
  );
}
