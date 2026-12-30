import type { Metadata } from "next";
import Link from "next/link";
import { PlatformJsonLd } from "@/components/platform/JsonLd";
import { DeploymentVisual } from "@/components/platform/illustrations";
import { CodeIcon, LifeBuoyIcon, RefreshIcon } from "@/components/platform/icons";
import {
  DarkHeading,
  DarkPanel,
  FaqAccordion,
  FinalCta,
  PartsList,
  PlatformSection,
  SectionHeading,
  SplitHero,
  Steps,
} from "@/components/platform/sections";
import { PLATFORM_SEO, platformMetadata } from "@/lib/platform/seo";
import { theme as t } from "@/components/theme";

const faqs = [
  { q: "Can Recurv run in our own data centre?", a: "Yes. Recurv is installed in your preferred cloud or your own data centre." },
  { q: "Who installs Recurv?", a: "Our team installs Recurv, or we install it together with your IT team." },
  { q: "How do upgrades work?", a: "We deliver a new version of Recurv to your installation every quarter, as part of support." },
  { q: "Who has access to our installation?", a: "You choose. Either you control access and let our team in when you need help, or our team has ongoing access to support and upgrade the platform." },
  { q: "Can our own IT team run Recurv?", a: "Yes. Your IT team can run Recurv day to day, with our team behind them." },
  { q: "Which countries and currencies does Recurv support?", a: "We configure your countries, currencies and tax for you during the integration." },
  { q: "How does Recurv connect to our payment rails?", a: "We integrate Recurv with your payment systems, including mobile money, from your integration documents." },
];

export const metadata: Metadata = platformMetadata(PLATFORM_SEO.deployment);

export default function DeploymentPage() {
  return (
    <>
      <PlatformJsonLd page={PLATFORM_SEO.deployment} faqs={faqs} />
      <SplitHero
        eyebrow="PLATFORM  /  DEPLOYMENT AND SUPPORT"
        title="Your platform, in your environment,"
        accent="under your brand."
        body="Recurv is white label payment software that you license and run as your own. It is installed in your preferred cloud or your own data centre, by our team or together with yours. We support it and keep upgrading it after launch."
        chips={["LICENCE", "INTEGRATE", "CONFIGURE", "INSTALL", "SUPPORT"]}
        visual={<DeploymentVisual />}
      />
      <PlatformSection>
        <SectionHeading eyebrow="PROCESS" title="How does Recurv get live?" intro="Recurv goes live in five steps." />
        <Steps
          columns={5}
          items={[
            { n: "STEP 01", title: "Licence", body: "You buy a software licence for your business." },
            { n: "STEP 02", title: "Integrate", body: "We integrate Recurv with your payment systems from your integration documents." },
            { n: "STEP 03", title: "Configure", body: "We configure your countries, currencies and tax as part of the integration." },
            { n: "STEP 04", title: "Install", body: "Recurv is installed in your preferred cloud or your own data centre. It is fully branded as your own product when we install it." },
            { n: "STEP 05", title: "Support and upgrade", body: "We support the platform and keep upgrading it." },
          ]}
        />
      </PlatformSection>
      <PlatformSection>
        <DarkPanel>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[540px_1fr] lg:items-start">
            <DarkHeading eyebrow="SECURITY DETAIL" title="Where does" accent="your data live?" />
            <p className="m-0 pt-0 text-[17px] leading-[27px] lg:pt-9" style={{ color: "rgba(246,245,240,0.65)" }}>
              Your data lives in your own environment. Recurv runs in your cloud or your own data centre, so your data stays in your systems.
              <br />
              <br />
              <span className="font-medium" style={{ color: t.inkOnDeep }}>Your environment.</span> You choose where Recurv is installed.
              <br />
              <span className="font-medium" style={{ color: t.inkOnDeep }}>Your choice of access.</span> You choose how our team gets access. Either you control access and let our team in when you need help, or our team has ongoing access to support and upgrade the platform.
              <br />
              <span className="font-medium" style={{ color: t.inkOnDeep }}>Your countries.</span> Countries, currencies and tax are configured for you as part of the integration.
              <br />
              <span className="font-medium" style={{ color: t.inkOnDeep }}>Your books.</span> Double-entry accounting records every movement of money, so your finance and audit teams can follow each one.
            </p>
          </div>
        </DarkPanel>
      </PlatformSection>
      <PlatformSection>
        <SectionHeading
          eyebrow="SUPPORT"
          title="What happens after"
          accent="Recurv goes live?"
          intro="We support Recurv after launch, and the platform keeps improving."
        />
        <PartsList
          items={[
            { n: "01", icon: <LifeBuoyIcon />, title: "Who supports it", body: "Our team supports the platform. Or your IT team runs it day to day, with our team behind them." },
            { n: "02", icon: <RefreshIcon />, title: "How upgrades arrive", body: "We deliver a new version of Recurv to your installation every quarter." },
            {
              n: "03",
              icon: <CodeIcon />,
              title: "Who builds it",
              body: (
                <>
                  Recurv is built and supported by Clickmod, the software engineering company behind it.{" "}
                  <Link href="/about" className="font-medium transition-colors duration-[140ms] hover:text-[var(--primary-hover)]" style={{ color: t.primary }}>
                    About us →
                  </Link>
                </>
              ),
            },
          ]}
        />
      </PlatformSection>
      <FaqAccordion eyebrow="IT AND RISK FAQS" title="What would your IT team" accent="ask about Recurv?" items={faqs} />
      <FinalCta
        title="Plan your Recurv installation"
        accent="with us."
        body="Book an online demo. Bring your IT and risk teams, and we answer their questions."
      />
    </>
  );
}
