import type { Metadata } from "next";
import { DownloadForm } from "@/components/platform/DownloadForm";
import { CheckIcon } from "@/components/platform/icons";
import { PlatformJsonLd } from "@/components/platform/JsonLd";
import { PlatformContainer } from "@/components/platform/PlatformContainer";
import { SplitHero } from "@/components/platform/sections";
import { PLATFORM_SEO, platformMetadata } from "@/lib/platform/seo";
import { theme as t } from "@/components/theme";

export const metadata: Metadata = platformMetadata(PLATFORM_SEO.overview);

const INSIDE = [
  "How Recurv adds a new business value layer to your payment systems",
  "The three benefits: new revenue, business customers who stay, and more chances to sell",
  "The five parts of the platform and what each one does",
  "What Recurv can do for banks, payment processors and mobile money operators",
  "How Recurv is integrated, installed, branded and supported",
];

export default function PlatformOverviewDownloadPage() {
  return (
    <>
      <PlatformJsonLd page={PLATFORM_SEO.overview} />
      <SplitHero
        layout="split"
        showCta={false}
        eyebrow="PLATFORM OVERVIEW"
        title="The Recurv"
        accent="platform overview"
        body="Take Recurv to your team. The overview explains what the Recurv platform does for your business, and how it fits the payment systems you already run."
      />
      <section className="pb-16 lg:pb-24">
        <PlatformContainer className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          <div className="flex flex-col gap-8 rounded-2xl p-6 lg:p-14" style={{ background: t.surfaceAlt }}>
            <p className="m-0 text-[11px]" style={{ color: t.primary, fontFamily: t.fontMono, letterSpacing: "0.1364em" }}>
              WHAT IS INSIDE
            </p>
            <h2
              className="m-0"
              style={{
                fontSize: "var(--fs-platform-panel)",
                fontFamily: t.fontDisplay,
                fontWeight: 500,
                letterSpacing: "-0.035em",
                color: t.ink,
              }}
            >
              What is in the <span style={{ color: t.primary }}>Recurv platform overview?</span>
            </h2>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-[180px_1fr]">
              <div
                className="flex min-h-[220px] flex-col justify-between rounded-lg p-5 lg:min-h-[254px]"
                style={{ background: t.surfaceDeep, color: t.inkOnDeep }}
              >
                <p className="m-0 text-[9px]" style={{ color: t.lilac, fontFamily: t.fontMono, letterSpacing: "0.1em" }}>
                  PLATFORM OVERVIEW
                </p>
                <p className="m-0 text-[20px] font-medium">Recurv.</p>
                <p className="m-0 text-[8px]" style={{ color: t.inkOnDeepSoft, fontFamily: t.fontMono, letterSpacing: "0.1em" }}>
                  COVER FROM THE OVERVIEW DOCUMENT
                </p>
              </div>
              <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
                {INSIDE.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] leading-[22px]" style={{ color: t.ink }}>
                    <CheckIcon />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <DownloadForm />
        </PlatformContainer>
      </section>
    </>
  );
}
