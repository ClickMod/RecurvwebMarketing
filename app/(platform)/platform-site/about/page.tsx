import type { Metadata } from "next";
import Image from "next/image";
import { PlatformJsonLd } from "@/components/platform/JsonLd";
import {
  DarkHeading,
  DarkPanel,
  FinalCta,
  PlatformSection,
  ProofBar,
  SectionHeading,
  SplitHero,
} from "@/components/platform/sections";
import { PLATFORM_SEO, platformMetadata } from "@/lib/platform/seo";
import { theme as t } from "@/components/theme";

export const metadata: Metadata = platformMetadata(PLATFORM_SEO.about);

export default function AboutPage() {
  return (
    <>
      <PlatformJsonLd page={PLATFORM_SEO.about} />
      <SplitHero
        layout="split"
        eyebrow="ABOUT"
        title="The team that built"
        accent="and runs Recurv"
        body="Recurv is a recurring payments platform, built and supported by Clickmod, an established software engineering company. We build Recurv, run it in South Africa as our own product, and now license it to banks, payment processors and mobile money operators."
      />
      <PlatformSection>
        <div className="grid grid-cols-1 gap-10 border-t pt-10 lg:grid-cols-[520px_1fr] lg:pt-16" style={{ borderColor: t.line }}>
          <SectionHeading eyebrow="OUR STORY" title="Why did we" accent="build Recurv?" />
          <div className="flex flex-col gap-5 lg:pt-9">
            <p className="m-0 text-[17px] leading-7 lg:text-[19px] lg:leading-[30px]" style={{ color: t.ink }}>
              Recurv started as our own product in South Africa. Businesses there spent hours chasing monthly payments and matching them in spreadsheets. We built Recurv to run the whole cycle in one place: sign-up, mandate, collection, reconciliation and payout.
            </p>
            <p className="m-0 text-[16px] leading-7 lg:text-[17px] lg:leading-[27px]" style={{ color: t.inkSoft }}>
              Recurv now runs in the South African market as our own product. Banks, processors and operators have the same customers with the same problem. So we now offer the same platform to them, fully branded as their own product.
            </p>
            <p className="m-0 text-[16px] leading-7 lg:text-[17px] lg:leading-[27px]" style={{ color: t.inkSoft }}>
              Recurv is built and supported by{" "}
              <a href="https://clickmod.co.za" target="_blank" rel="noopener noreferrer" className="underline" style={{ color: t.primary }}>
                Clickmod
              </a>
              , an established software engineering company.
            </p>
          </div>
        </div>
      </PlatformSection>
      <PlatformSection>
        <DarkPanel padding="roomy">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[420px_1fr] lg:items-center lg:gap-[72px]">
            <div className="relative min-h-[280px] overflow-hidden rounded-xl lg:min-h-[480px]">
              <Image
                src="/clickmod-team-image-riaan.png.webp"
                alt="Riaan Backer, founder of Recurv"
                fill
                sizes="(min-width: 1024px) 420px, 100vw"
                className="object-cover object-top"
              />
            </div>
            <div className="flex flex-col gap-6">
              <DarkHeading size="founder" eyebrow="FOUNDER" title="Who founded" accent="Recurv?" />
              <p className="m-0 text-[16px] leading-7 lg:text-[17px] lg:leading-7" style={{ color: "rgba(246,245,240,0.65)" }}>
                Riaan Backer founded Recurv. Before Recurv, Riaan worked in banking at FNB, one of South Africa&apos;s four largest banks. He also worked on several mobile banking deployments across Africa, each connected to a different core banking system. That experience shapes how Recurv fits with the systems a bank already runs.
              </p>
            </div>
          </div>
        </DarkPanel>
      </PlatformSection>
      <ProofBar />
      <PlatformSection>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[520px_1fr]">
          <SectionHeading eyebrow="THE TEAM" title="Who builds and" accent="supports Recurv?" />
          <div className="flex flex-col gap-7 lg:pt-9">
            <p className="m-0 text-[16px] leading-7 lg:text-[17px] lg:leading-[27px]" style={{ color: t.inkSoft }}>
              The Clickmod engineering team builds, supports and upgrades Recurv. Clickmod has 12 engineers and has been in business for five years. The team covers product design, engineering, integration and support.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {["PRODUCT DESIGN", "ENGINEERING", "INTEGRATION", "SUPPORT"].map((role) => (
                <span
                  key={role}
                  className="rounded-full px-3.5 py-1.5 text-[10px]"
                  style={{ background: t.lavender, color: t.primary, fontFamily: t.fontMono, letterSpacing: "0.1em" }}
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
        </div>
      </PlatformSection>
      <FinalCta
        title="Meet the team"
        accent="behind Recurv"
        body="Book an online demo, and meet the people who build and support the platform."
      />
    </>
  );
}
