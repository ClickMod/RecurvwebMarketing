import type { Metadata } from "next";
import { PlatformJsonLd } from "@/components/platform/JsonLd";
import { ApiRequestVisual } from "@/components/platform/illustrations";
import { CodeIcon, FileIcon, LayoutIcon, RefreshIcon, TrendIcon } from "@/components/platform/icons";
import {
  BenefitGrid,
  DarkHeading,
  DarkPanel,
  FinalCta,
  PartsList,
  PlatformSection,
  RelatedPages,
  SectionHeading,
  SplitHero,
  Steps,
} from "@/components/platform/sections";
import { PLATFORM_SEO, platformMetadata } from "@/lib/platform/seo";
import { theme as t } from "@/components/theme";

export const metadata: Metadata = platformMetadata(PLATFORM_SEO.api);

export default function ApiPage() {
  return (
    <>
      <PlatformJsonLd page={PLATFORM_SEO.api} />
      <SplitHero
        eyebrow="PLATFORM  /  API AND MCP"
        title="Connect any merchant's business systems through a full"
        accent="recurring payments API."
        body="Recurv is fully API-driven. Every screen in the back office, merchant portal and consumer portal runs on the Recurv API, so you can also run Recurv as a headless platform behind your own front end. Merchants of every size connect their own business systems to your platform. Full API today, with an MCP layer delivered as part of your installation. With MCP, a merchant's AI assistant can work with Recurv directly, for example to check a payment or add a customer."
        chips={["MANDATES", "PAYMENTS", "PAYOUTS", "WEBHOOKS", "MCP"]}
        visual={<ApiRequestVisual />}
      />
      <PlatformSection>
        <DarkPanel>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[540px_1fr] lg:items-start">
            <DarkHeading eyebrow="HEADLESS" title="Can we run Recurv" accent="behind our own front end?" />
            <p className="m-0 pt-0 text-[17px] leading-[27px] lg:pt-9" style={{ color: "rgba(246,245,240,0.65)" }}>
              <span className="font-medium" style={{ color: t.inkOnDeep }}>Yes.</span> Recurv is fully API-driven, so it can also act as a headless platform. Every screen in the Recurv back office, merchant portal and consumer portal runs on the same API. Your team can build its own screens, inside your own banking app or merchant portal, and use Recurv behind them.
            </p>
          </div>
        </DarkPanel>
      </PlatformSection>
      <PlatformSection>
        <SectionHeading
          eyebrow="CONNECTION POINTS"
          title="What connects to Recurv,"
          accent="and where?"
          intro="Recurv connects on two sides."
        />
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          <article className="rounded-xl border p-9" style={{ borderColor: t.line }}>
            <p className="m-0 text-[11px]" style={{ color: t.inkSoft, fontFamily: t.fontMono, letterSpacing: "0.1364em" }}>YOUR SIDE</p>
            <h3 className="mt-3.5 mb-3.5" style={{ fontSize: "var(--fs-h3)", fontFamily: t.fontDisplay, fontWeight: 500, letterSpacing: "-0.025em" }}>Your payment systems</h3>
            <p className="m-0 text-[15px] leading-6" style={{ color: t.inkSoft }}>
              We integrate Recurv with your payment systems, including mobile money, from your integration documents. This is done for each client, as part of the installation.
            </p>
          </article>
          <article className="rounded-xl p-9" style={{ background: t.primary, color: "#FFFFFF" }}>
            <p className="m-0 text-[11px]" style={{ color: "rgba(255,255,255,0.7)", fontFamily: t.fontMono, letterSpacing: "0.1364em" }}>THE MERCHANT SIDE</p>
            <h3 className="mt-3.5 mb-3.5" style={{ fontSize: "var(--fs-h3)", fontFamily: t.fontDisplay, fontWeight: 500, letterSpacing: "-0.025em" }}>Their business systems</h3>
            <p className="m-0 text-[15px] leading-6" style={{ color: "rgba(255,255,255,0.85)" }}>
              Merchants connect their accounting, ERP, CRM and other systems through the API and webhooks today. The MCP layer is delivered with your installation.
            </p>
          </article>
        </div>
      </PlatformSection>
      <PlatformSection>
        <SectionHeading
          eyebrow="HOW IT WORKS"
          title="How does a merchant connect"
          accent="to the Recurv API?"
          intro="A merchant connects in three steps."
        />
        <Steps
          columns={3}
          items={[
            { n: "STEP 01", title: "Get API keys", body: "The merchant creates test and live API keys on the Developers page of the merchant portal." },
            { n: "STEP 02", title: "Build and test", body: "The merchant's developers build against the test environment, with the same API as live." },
            { n: "STEP 03", title: "Go live", body: "The merchant switches to the live key and sets up webhooks for the events it needs." },
          ]}
        />
      </PlatformSection>
      <PlatformSection>
        <SectionHeading
          eyebrow="WHAT THE API COVERS"
          title="What can merchants do"
          accent="through the API?"
          intro="The API has rate limits to protect the platform. We share the full API documentation with each client when they sign up."
        />
        <PartsList
          items={[
            { n: "01", icon: <FileIcon />, title: "Mandates", body: "Create and manage them." },
            { n: "02", icon: <TrendIcon size={20} />, title: "Debits and payments", body: "Start them and check their status." },
            { n: "03", icon: <LayoutIcon />, title: "Payouts", body: "See what is paid out and when." },
            { n: "04", icon: <RefreshIcon />, title: "Banks", body: "Look up bank details." },
            { n: "05", icon: <CodeIcon />, title: "Events", body: "Get each change, by signed webhook, with a way to resend." },
          ]}
        />
      </PlatformSection>
      <PlatformSection>
        <SectionHeading
          eyebrow="USE CASES"
          title="What do merchants"
          accent="connect to Recurv?"
          intro="Three common connections."
        />
        <BenefitGrid
          items={[
            { kicker: "ACCOUNTING", title: "An accounting system", body: "Pulls each payment and payout, so the merchant's books update without manual capture." },
            { kicker: "CRM", title: "A CRM", body: "Creates a customer and a mandate in Recurv when a sale closes." },
            { kicker: "ERP", title: "An ERP", body: "Sends variable amounts for the month, and receives the status of each payment by webhook." },
          ]}
        />
      </PlatformSection>
      <RelatedPages
        links={[
          { href: "/platform/deployment", label: "Deployment and support →" },
          { href: "/platform/back-office", label: "Back office and accounting →" },
        ]}
      />
      <FinalCta
        title="Talk to us about"
        accent="the Recurv API."
        body="Book an online demo. Bring your technical team, and we show you the API and how it connects."
      />
    </>
  );
}
