import type { Metadata } from "next";
import Link from "next/link";
import { PlatformJsonLd } from "@/components/platform/JsonLd";
import { LayerDiagram } from "@/components/platform/illustrations";
import { BuildingIcon, ChatIcon, CodeIcon, HeartIcon, LayoutIcon, LifeBuoyIcon, ShopIcon, TrendIcon } from "@/components/platform/icons";
import {
  BenefitGrid,
  DarkHeading,
  DarkPanel,
  FinalCta,
  PartsList,
  PlatformSection,
  ProofBar,
  SectionHeading,
  SplitHero,
} from "@/components/platform/sections";
import { PLATFORM_SEO, platformMetadata } from "@/lib/platform/seo";
import { theme as t } from "@/components/theme";

export const metadata: Metadata = platformMetadata(PLATFORM_SEO.platform);

export default function PlatformOverviewPage() {
  return (
    <>
      <PlatformJsonLd page={PLATFORM_SEO.platform} />
      <SplitHero
        layout="split"
        eyebrow="PLATFORM  /  OVERVIEW"
        title="A recurring payments platform that adds new value to"
        accent="the payment systems you run"
        body="Recurv is a white label payment solution for banks, payment processors and mobile money operators. It adds a business value layer on top of the payment systems you already run: mandates, billing, retries, accounting, reconciliation and payouts. Recurv is fully branded as your own product when we install it."
        secondaryHref="/platform-overview"
        secondaryLabel="Download the platform overview"
      />
      <PlatformSection>
        <DarkPanel>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[540px_1fr] lg:gap-16">
            <div className="flex flex-col gap-5">
              <DarkHeading eyebrow="HOW IT FITS" title="How does Recurv connect to" accent="what you already have?" />
              <div className="flex flex-col gap-3 text-[16px] leading-[26px]" style={{ color: "rgba(246,245,240,0.65)" }}>
                <p className="m-0">Recurv works with your payment systems and replaces none of them. It has three layers:</p>
                <p className="m-0">1. Your payment systems stay as they are. We integrate Recurv with them from your integration documents.</p>
                <p className="m-0">2. Recurv sits on top. It runs mandates, billing, retries, accounting, reconciliation and payouts.</p>
                <p className="m-0">3. Your merchants and their customers use it under your brand. They see your name, not ours.</p>
              </div>
            </div>
            <LayerDiagram />
          </div>
        </DarkPanel>
      </PlatformSection>
      <PlatformSection>
        <SectionHeading
          eyebrow="CAPABILITIES"
          title="What are the parts of"
          accent="the Recurv platform?"
          intro="Recurv has five groups of features. Each group has its own page."
        />
        <PartsList
          items={[
            {
              n: "01",
              icon: <LayoutIcon />,
              title: "Back office and accounting",
              bullets: [
                "Back office to run merchants, plans, mandates and payment runs",
                "Merchant onboarding with review and approval",
                "Configurable fees: flat, percentage or tiered",
                "Double-entry accounting on T-accounts",
                "Settlement and reconciliation engine",
                "Automatic merchant payouts",
              ],
              meta: "FOR OPERATIONS AND FINANCE",
              href: "/platform/back-office",
              linkLabel: "Back office and accounting →",
            },
            {
              n: "02",
              icon: <BuildingIcon />,
              title: "Merchant portal",
              bullets: [
                "A merchant portal for plans, customers, collections and payouts",
                "Flexible billing and branded invoices",
                "Retries that work around weekends and public holidays",
              ],
              meta: "FOR YOUR BUSINESS CUSTOMERS",
              href: "/platform/merchant-portal",
              linkLabel: "Merchant portal →",
            },
            {
              n: "03",
              icon: <ChatIcon />,
              title: "Consumer sign-up and channels",
              bullets: [
                "Digital mandates and online sign-up",
                "WhatsApp, SMS and email messages, and a web portal",
              ],
              meta: "FOR THEIR CUSTOMERS",
              href: "/platform/consumer-channels",
              linkLabel: "Consumer channels →",
            },
            {
              n: "04",
              icon: <CodeIcon />,
              title: "API and MCP",
              bullets: [
                "Fully API-driven, so Recurv can also run headless behind your own front end",
                "Full API today, with an MCP layer delivered as part of your installation",
              ],
              meta: "FOR CONNECTING",
              href: "/platform/api",
              linkLabel: "API and MCP →",
            },
            {
              n: "05",
              icon: <LifeBuoyIcon />,
              title: "Deployment and support",
              bullets: [
                "Installed in your preferred cloud or your own data centre",
                "Fully branded as your own product when we install it",
                "Supported and upgraded after launch",
              ],
              meta: "IN YOUR ENVIRONMENT",
              href: "/platform/deployment",
              linkLabel: "Deployment and support →",
            },
          ]}
        />
      </PlatformSection>
      <PlatformSection>
        <SectionHeading
          eyebrow="BENEFITS"
          title="Why does the Recurv platform matter"
          accent="to your business?"
          intro="Each part of Recurv supports one of three results: new revenue, business customers who stay, and more chances to sell."
        />
        <BenefitGrid
          items={[
            { n: "01", icon: <TrendIcon />, title: "New revenue", body: "Configurable fees let you charge for each transaction, payout and message. You decide the fee for each merchant." },
            { n: "02", icon: <HeartIcon />, title: "Business customers who stay", body: "You provide billing and collections directly to your business customers, not an outside provider. Automatic invoices and reminders mean merchants spend less time chasing payments, so they have every reason to stay on your platform." },
            { n: "03", icon: <ShopIcon />, title: "More chances to sell", body: "You see each merchant's collections and payouts every day. That gives your teams more reasons to offer accounts, credit and your other products." },
          ]}
        />
      </PlatformSection>
      <PlatformSection beige>
        <SectionHeading
          eyebrow="USE CASES"
          title="Which businesses would you"
          accent="offer Recurv to?"
          intro="Recurv is one platform for small, medium and enterprise merchants. Any business that collects money every month can use it. For example:"
        />
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            ["A gym or fitness club", "Collects monthly memberships, and sends reminders before each payment."],
            ["A school or training provider", "Collects fees on payment plans, with invoices sent to each parent or student."],
            ["An insurer or service company", "Collects variable amounts from thousands of customers, and reconciles every payment in its own systems through the API."],
          ].map(([title, body]) => (
            <article key={title} className="rounded-xl border bg-white p-8" style={{ borderColor: t.line }}>
              <h3 className="m-0" style={{ fontSize: "var(--fs-h3)", fontFamily: t.fontDisplay, fontWeight: 500, letterSpacing: "-0.025em" }}>{title}</h3>
              <p className="mt-4 mb-0 text-[15px] leading-6" style={{ color: t.inkSoft }}>{body}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-8 text-[15px] font-medium">
          <span className="text-[11px] font-normal" style={{ color: t.inkSoft, fontFamily: t.fontMono, letterSpacing: "0.1364em" }}>SEE RECURV FOR</span>
          <Link href="/solutions/banks" className="transition-colors duration-[140ms] hover:text-[var(--primary-hover)]" style={{ color: t.primary }}>Banks →</Link>
          <Link href="/solutions/payment-processors" className="transition-colors duration-[140ms] hover:text-[var(--primary-hover)]" style={{ color: t.primary }}>Payment processors →</Link>
          <Link href="/solutions/mobile-money-operators" className="transition-colors duration-[140ms] hover:text-[var(--primary-hover)]" style={{ color: t.primary }}>Mobile money operators →</Link>
        </div>
      </PlatformSection>
      <ProofBar />
      <FinalCta
        title="See the Recurv platform"
        accent="working."
        body="Book an online demo. We show you each part of the platform and how it fits your payment systems."
      />
    </>
  );
}
