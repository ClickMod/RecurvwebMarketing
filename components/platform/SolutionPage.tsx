import Link from "next/link";
import { PlatformJsonLd } from "@/components/platform/JsonLd";
import { BuildingIcon, ChatIcon, CodeIcon, HeartIcon, LayoutIcon, ShopIcon, TrendIcon } from "@/components/platform/icons";
import {
  BenefitGrid,
  FinalCta,
  PartsList,
  PlatformSection,
  ProofBar,
  SectionHeading,
  SplitHero,
  Steps,
} from "@/components/platform/sections";
import type { PlatformSeoPage } from "@/lib/platform/seo";
import { theme as t } from "@/components/theme";

const OFFER_ICONS = [<LayoutIcon key="1" />, <BuildingIcon key="2" />, <ChatIcon key="3" />, <CodeIcon key="4" />];
const BENEFIT_ICONS = [<TrendIcon key="1" />, <HeartIcon key="2" />, <ShopIcon key="3" />];

export function SolutionPage({
  seo,
  eyebrow,
  title,
  accent,
  body,
  problemTitle,
  problemAccent,
  problems,
  benefitTitle,
  benefitAccent,
  benefits,
  offerTitle,
  offerAccent,
  offers,
  fitTitle,
  fitAccent,
  steps,
  ctaTitle,
  ctaAccent,
  ctaBody,
}: {
  seo: PlatformSeoPage;
  eyebrow: string;
  title: string;
  accent: string;
  body: string;
  problemTitle: string;
  problemAccent: string;
  problems: { n: string; title: string; body: string }[];
  benefitTitle: string;
  benefitAccent: string;
  benefits: { n: string; title: string; body: string }[];
  offerTitle: string;
  offerAccent: string;
  offers: { n: string; title: string; body: string; meta: string; href: string; linkLabel: string }[];
  fitTitle: string;
  fitAccent: string;
  steps: { n: string; title: string; body: string }[];
  ctaTitle: string;
  ctaAccent?: string;
  ctaBody: string;
}) {
  return (
    <>
      <PlatformJsonLd page={seo} />
      <SplitHero layout="split" eyebrow={eyebrow} title={title} accent={accent} body={body} />
      <PlatformSection>
        <div className="rounded-2xl px-5 py-10 lg:p-16" style={{ background: t.surfaceAlt }}>
          <SectionHeading wide eyebrow="THE PROBLEM" title={problemTitle} accent={problemAccent} />
          <BenefitGrid variant="cards" items={problems} />
        </div>
      </PlatformSection>
      <PlatformSection>
        <SectionHeading wide eyebrow="BENEFITS" title={benefitTitle} accent={benefitAccent} />
        <BenefitGrid items={benefits.map((item, index) => ({ ...item, icon: BENEFIT_ICONS[index] }))} />
      </PlatformSection>
      <PlatformSection>
        <SectionHeading eyebrow="CAPABILITIES" title={offerTitle} accent={offerAccent} />
        <PartsList items={offers.map((item, index) => ({ ...item, icon: OFFER_ICONS[index] }))} />
      </PlatformSection>
      <PlatformSection>
        <SectionHeading
          wide
          eyebrow="HOW IT WORKS"
          title={fitTitle}
          accent={fitAccent}
          action={
            <Link href="/platform/deployment" className="text-[15px] font-medium transition-colors duration-[140ms] hover:text-[var(--primary)]" style={{ color: t.ink }}>
              How deployment and support work →
            </Link>
          }
        />
        <Steps columns={3} rule="ink" items={steps} />
      </PlatformSection>
      <ProofBar />
      <FinalCta title={ctaTitle} accent={ctaAccent} body={ctaBody} />
    </>
  );
}

const capabilityLinks = {
  backOffice: { href: "/platform/back-office", linkLabel: "Back office and accounting →", meta: "FOR OPERATIONS AND FINANCE" },
  portalBanks: { href: "/platform/merchant-portal", linkLabel: "Merchant portal →", meta: "FOR YOUR BUSINESS CUSTOMERS" },
  portalMerchants: { href: "/platform/merchant-portal", linkLabel: "Merchant portal →", meta: "FOR YOUR MERCHANTS" },
  channels: { href: "/platform/consumer-channels", linkLabel: "Consumer channels →", meta: "FOR THEIR CUSTOMERS" },
  api: { href: "/platform/api", linkLabel: "API and MCP →", meta: "FOR CONNECTING" },
};

export { capabilityLinks };
