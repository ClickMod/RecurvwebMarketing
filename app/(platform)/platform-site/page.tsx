import type { Metadata } from "next";
import Link from "next/link";
import { PlatformJsonLd } from "@/components/platform/JsonLd";
import { LayerDiagram, MerchantPortalVisual } from "@/components/platform/illustrations";
import { PlatformButton } from "@/components/platform/PlatformButton";
import {
  BankIcon,
  BuildingIcon,
  CardIcon,
  ChatIcon,
  CodeIcon,
  HeartIcon,
  LayoutIcon,
  LifeBuoyIcon,
  PhoneIcon,
  ShopIcon,
  TrendIcon,
} from "@/components/platform/icons";
import {
  BenefitGrid,
  DarkHeading,
  DarkPanel,
  FaqAccordion,
  FinalCta,
  PartsList,
  PlatformSection,
  ProofBar,
  SectionHeading,
  SplitHero,
  Steps,
} from "@/components/platform/sections";
import { PLATFORM_SEO, platformMetadata } from "@/lib/platform/seo";
import { theme as t } from "@/components/theme";

const faqs = [
  {
    q: "Does Recurv replace our payment systems?",
    a: "No. Recurv sits on top of the payment systems you already run. We integrate it with them from your integration documents.",
  },
  {
    q: "Is Recurv a payment gateway?",
    a: "No. A payment gateway moves a single payment. Recurv manages everything around recurring payments: mandates, billing, retries, invoices, accounting and payouts. It uses your existing payment systems to move the money.",
  },
  {
    q: "Can Recurv carry our brand?",
    a: "Yes. Recurv is fully branded as your own product when we install it. Your merchants and their customers see your name.",
  },
  {
    q: "Where does Recurv run, and can our IT team run it?",
    a: "Recurv is installed in your preferred cloud or your own data centre, by our team or together with yours. We support it and keep upgrading it.",
  },
  {
    q: "Which countries and currencies does Recurv support?",
    a: "We configure your countries, currencies and tax for you during the integration.",
  },
  {
    q: "How do we buy Recurv?",
    a: "You buy a software licence, and we support and upgrade the platform. Book a demo to talk about a licence for your business.",
  },
];

export const metadata: Metadata = platformMetadata(PLATFORM_SEO.home);

export default function PlatformHomePage() {
  return (
    <>
      <PlatformJsonLd page={PLATFORM_SEO.home} faqs={faqs} />
      <SplitHero
        eyebrow="WHITE LABEL RECURRING PAYMENTS PLATFORM"
        title="Earn more from the business customers"
        accent="you already have."
        body="Recurv is a white label payment platform for banks, payment processors and mobile money operators. It sits on top of the payment systems you already run. You provide recurring billing, collections and reconciliation directly to your business customers, under your brand, so they have more reasons to stay with you. You set the fees, so every merchant on Recurv adds to your income."
        secondaryHref="/platform-overview"
        secondaryLabel="Download the platform overview"
        chips={["MANDATES", "BILLING", "COLLECTIONS", "RECONCILIATION", "PAYOUTS"]}
        visual={<MerchantPortalVisual />}
      />
      <PlatformSection>
        <SectionHeading
          eyebrow="WHY RECURV"
          title="What does a recurring payments platform do"
          accent="for your business?"
          intro="Recurv gives you three ways to grow, from the business customers you already serve."
        />
        <BenefitGrid
          items={[
            {
              n: "01",
              icon: <TrendIcon />,
              title: "New revenue streams",
              body: "Charge your business customers for collections, payouts and messages. With configurable fees, you decide what you earn from each merchant: a flat fee, a percentage or tiered pricing.",
            },
            {
              n: "02",
              icon: <HeartIcon />,
              title: "Business customers who stay",
              body: "With Recurv, you provide the billing and collections service directly to your business customers, not an outside provider. When their daily payments run through your platform, they have every reason to stay with you.",
            },
            {
              n: "03",
              icon: <ShopIcon />,
              title: "More chances to sell",
              body: "Every merchant on Recurv is a business you see every day, through its collections and payouts. Your teams get more chances to offer accounts, credit and your other products.",
            },
          ]}
        />
        <div className="mt-8 flex items-center gap-3">
          <span className="h-2 w-2 rounded-[2px]" style={{ background: t.primary }} />
          <p className="m-0 text-[17px] font-medium leading-[26px]" style={{ color: t.ink }}>
            One platform serves small, medium and enterprise merchants.
          </p>
        </div>
      </PlatformSection>
      <PlatformSection>
        <DarkPanel>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[540px_1fr] lg:gap-16">
            <div className="flex flex-col gap-5">
              <DarkHeading eyebrow="HOW IT FITS" title="Do you have to replace" accent="your payment systems?" />
              <p className="m-0 text-[16px] leading-[26px]" style={{ color: "rgba(246,245,240,0.65)" }}>
                <span className="font-medium" style={{ color: t.inkOnDeep }}>No.</span> Recurv connects to the payment systems you already run and replaces none of them. We integrate Recurv with your systems from your integration documents. Recurv then adds a new business value layer on top: mandates, billing, collections, retries, accounting and reconciliation.
              </p>
              <PlatformButton href="/platform" variant="onDarkOutline" size="compact" className="w-fit">
                See the platform →
              </PlatformButton>
            </div>
            <LayerDiagram />
          </div>
        </DarkPanel>
      </PlatformSection>
      <ProofBar />
      <PlatformSection>
        <SectionHeading
          eyebrow="THE PLATFORM"
          title="What is in the"
          accent="Recurv platform?"
          intro="Recurv has five parts: one for your own teams, one for your business customers, one for their customers, one to connect it all, and deployment and support in your own environment."
        />
        <PartsList
          items={[
            {
              n: "01",
              icon: <LayoutIcon />,
              title: "Back office and accounting",
              body: "Run every merchant, fee and payout from one back office. Double-entry accounting, settlement and reconciliation keep the books balanced.",
              meta: "FOR YOUR TEAMS",
              href: "/platform/back-office",
              linkLabel: "Back office →",
            },
            {
              n: "02",
              icon: <BuildingIcon />,
              title: "Merchant portal",
              body: "Give each business customer its own portal for plans, collections, invoices and payouts, under your brand.",
              meta: "FOR YOUR BUSINESS CUSTOMERS",
              href: "/platform/merchant-portal",
              linkLabel: "Merchant portal →",
            },
            {
              n: "03",
              icon: <ChatIcon />,
              title: "Consumer sign-up and channels",
              body: "Consumers sign up and give their mandate online. Reminders and invoices go out on WhatsApp, SMS and email.",
              meta: "FOR THEIR CUSTOMERS",
              href: "/platform/consumer-channels",
              linkLabel: "Consumer channels →",
            },
            {
              n: "04",
              icon: <CodeIcon />,
              title: "API and MCP",
              body: "Recurv is fully API-driven, so it can also run headless behind your own front end. Merchants of every size connect their own business systems. Full API today, with an MCP layer delivered as part of your installation.",
              meta: "TO CONNECT IT ALL",
              href: "/platform/api",
              linkLabel: "API and MCP →",
            },
            {
              n: "05",
              icon: <LifeBuoyIcon />,
              title: "Deployment and support",
              body: "Recurv is installed in your preferred cloud or your own data centre, fully branded as your own product. We support the platform and keep upgrading it.",
              meta: "IN YOUR ENVIRONMENT",
              href: "/platform/deployment",
              linkLabel: "Deployment and support →",
            },
          ]}
        />
      </PlatformSection>
      <PlatformSection beige>
        <SectionHeading
          eyebrow="SOLUTIONS"
          title="Is Recurv built for"
          accent="a business like yours?"
          intro="Recurv is built for three kinds of institution. Each one can earn from it in its own way."
        />
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            [<BankIcon key="bank" />, "Banks", "Earn new fee income from your business banking customers, and keep them banking with you.", "/solutions/banks", "Recurv for banks →"],
            [<CardIcon key="card" />, "Payment processors", "Give merchants more than processing, and keep more of their volume with you.", "/solutions/payment-processors", "Recurv for payment processors →"],
            [<PhoneIcon key="phone" />, "Mobile money operators", "Add recurring collections for merchants, and give wallet users more reasons to use their wallet. We integrate Recurv with your mobile money platform as part of your installation.", "/solutions/mobile-money-operators", "Recurv for mobile money operators →"],
          ].map(([icon, title, body, href, label]) => (
            <Link
              key={String(title)}
              href={String(href)}
              className="group flex flex-col justify-between gap-4 rounded-xl border border-[var(--line)] bg-white p-8 no-underline transition-[border-color,box-shadow,transform] duration-[140ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[var(--primary)] hover:shadow-sm"
            >
              <div className="flex flex-col gap-4">
                {icon}
                <h3 className="m-0" style={{ fontSize: "var(--fs-h3)", fontFamily: t.fontDisplay, fontWeight: 500, letterSpacing: "-0.025em", color: t.ink }}>
                  {title}
                </h3>
                <p className="m-0 text-[15px] leading-6" style={{ color: t.inkSoft }}>
                  {body}
                </p>
              </div>
              <span className="pt-4 text-[14px] font-medium transition-colors duration-[140ms] group-hover:text-[var(--primary-hover)]" style={{ color: t.primary }}>
                {label}
              </span>
            </Link>
          ))}
        </div>
      </PlatformSection>
      <PlatformSection>
        <SectionHeading
          eyebrow="GETTING STARTED"
          title="How do you get"
          accent="Recurv running?"
          intro="Recurv goes live in four steps, and we stay with you after launch."
          action={
            <Link href="/platform/deployment" className="text-[14px] font-medium transition-colors duration-[140ms] hover:text-[var(--primary)]" style={{ color: t.ink }}>
              How deployment and support work →
            </Link>
          }
        />
        <Steps
          items={[
            { n: "STEP 01", title: "License Recurv", body: "You buy a software licence for your business." },
            { n: "STEP 02", title: "We integrate it", body: "We connect Recurv to your payment systems from your integration documents, and configure your countries, currencies and tax." },
            { n: "STEP 03", title: "We install it", body: "Recurv is installed in your preferred cloud or your own data centre, by our team or together with yours. It is fully branded as your own product when we install it." },
            { n: "STEP 04", title: "We support and upgrade it", body: "We support the platform and keep upgrading it." },
          ]}
        />
      </PlatformSection>
      <FaqAccordion eyebrow="PLATFORM FAQS" title="Questions about the" accent="Recurv platform" items={faqs} />
      <FinalCta
        title="See Recurv working"
        accent="for your business."
        body="Book an online demo. We show you the platform and talk through how it fits your payment systems."
      />
    </>
  );
}
