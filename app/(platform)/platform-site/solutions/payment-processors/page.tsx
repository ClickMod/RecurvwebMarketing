import type { Metadata } from "next";
import { capabilityLinks, SolutionPage } from "@/components/platform/SolutionPage";
import { PLATFORM_SEO, platformMetadata } from "@/lib/platform/seo";

export const metadata: Metadata = platformMetadata(PLATFORM_SEO.processors);

export default function ProcessorsPage() {
  return (
    <SolutionPage
      seo={PLATFORM_SEO.processors}
      eyebrow="SOLUTIONS  /  PAYMENT PROCESSORS"
      title="Give your merchants more than processing,"
      accent="under your own brand"
      body="Recurv is a white label recurring payments platform built for payment processors. You provide recurring billing, mandates, invoices and reconciliation directly to your merchants, on top of the processing you already run. You earn from every new service, and your merchants have more reasons to stay with you."
      problemTitle="Where does a payment processor"
      problemAccent="lose merchants today?"
      problems={[
        { n: "01", title: "Merchants leave for full-service platforms", body: "A merchant that wants billing, invoices and reconciliation in one place moves to a platform that has them." },
        { n: "02", title: "Processing alone is easy to compare on price", body: "When you offer only processing, merchants switch for a lower rate." },
        { n: "03", title: "Value-added services sit with others", body: "The billing tools that merchants use every day come from other providers." },
      ]}
      benefitTitle="What does Recurv do"
      benefitAccent="for a payment processor?"
      benefits={[
        { n: "01", title: "Value-added services to sell", body: "Configurable fees let you charge for each transaction, payout and message, on top of processing." },
        { n: "02", title: "Merchants who stay", body: "Your merchants get billing and collections directly from you. When their daily billing runs on your platform, they have every reason to stay." },
        { n: "03", title: "More volume on your platform", body: "Recurring collections bring a steady flow of payments, month after month, through the systems you run." },
      ]}
      offerTitle="What can you offer"
      offerAccent="your merchants?"
      offers={[
        { n: "01", title: "Back office and accounting", body: "Onboard merchants, set fees, settle and reconcile, and pay out automatically.", ...capabilityLinks.backOffice },
        { n: "02", title: "Merchant portal", body: "Each merchant gets its own portal for plans, collections, invoices and payouts.", ...capabilityLinks.portalMerchants },
        { n: "03", title: "Consumer sign-up and channels", body: "Digital mandates and sign-up links, with WhatsApp, SMS and email messages.", ...capabilityLinks.channels },
        { n: "04", title: "API and MCP", body: "Merchants connect their own systems. Full API today, with an MCP layer delivered as part of your installation.", ...capabilityLinks.api },
      ]}
      fitTitle="How does Recurv fit"
      fitAccent="your processing platform?"
      steps={[
        { n: "STEP 01", title: "We integrate it", body: "We integrate Recurv with your payment systems from your integration documents." },
        { n: "STEP 02", title: "We brand it", body: "Recurv is fully branded as your own product when we install it, in your preferred cloud or your own data centre." },
        { n: "STEP 03", title: "You offer it", body: "You offer recurring billing to your merchants as your own service." },
      ]}
      ctaTitle="See what Recurv can do"
      ctaAccent="for your merchants"
      ctaBody="Book an online demo. We show you the platform as your merchants would use it."
    />
  );
}
