import type { Metadata } from "next";
import { PlatformButton } from "@/components/platform/PlatformButton";
import { PlatformJsonLd } from "@/components/platform/JsonLd";
import { PlatformContainer } from "@/components/platform/PlatformContainer";
import {
  FaqAccordion,
  PlatformSection,
  SectionHeading,
  SplitHero,
  Steps,
} from "@/components/platform/sections";
import { PLATFORM_BOOKING_URL } from "@/lib/platform/booking";
import { PLATFORM_SEO, platformMetadata } from "@/lib/platform/seo";
import { theme as t } from "@/components/theme";

const faqs = [
  {
    q: "Who should join the demo?",
    a: "Anyone who will decide on Recurv or run it, such as product, payments, operations and IT. You can invite more people later.",
  },
  {
    q: "Do we need to prepare anything?",
    a: "No. If you can, bring a short note on the payment systems you run and the business customers you want to offer Recurv to.",
  },
  {
    q: "Is the demo on our own data?",
    a: "No. We use a demo account, so nothing of yours is needed.",
  },
];

export const metadata: Metadata = platformMetadata(PLATFORM_SEO.demo);

export default function BookDemoPage() {
  return (
    <>
      <PlatformJsonLd page={PLATFORM_SEO.demo} faqs={faqs} />
      <SplitHero
        layout="split"
        showCta={false}
        eyebrow="BOOK A DEMO"
        title="Book an online demo"
        accent="of the Recurv platform"
        body="Pick a time for an online meeting. We learn about your business, then show you the Recurv platform working: the back office, the merchant portal, consumer sign-up and the API. Allow at least one hour."
      />
      <section className="pb-16 lg:pb-24">
        <PlatformContainer>
          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border lg:grid-cols-2" style={{ borderColor: t.line }}>
            <div className="flex flex-col gap-8 p-6 lg:p-12" style={{ background: t.surfaceAlt }}>
              <div className="flex flex-col gap-5">
                <p className="m-0 text-[11px]" style={{ color: t.primary, fontFamily: t.fontMono, letterSpacing: "0.1364em" }}>
                  BOOKING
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
                  Pick a time <span style={{ color: t.primary }}>for your demo</span>
                </h2>
                <p className="m-0 flex items-center gap-2.5 text-[15px] leading-[22px]" style={{ color: t.ink }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" fill="none" stroke="#4F33D9" strokeWidth="2" />
                    <path d="M12 7v5l3 2" fill="none" stroke="#4F33D9" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  Allow at least one hour
                </p>
                <p className="m-0 flex items-center gap-2.5 text-[15px] leading-[22px]" style={{ color: t.ink }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="2" y="6" width="14" height="12" rx="2" fill="none" stroke="#4F33D9" strokeWidth="2" />
                    <path d="m16 10 6-3v10l-6-3" fill="none" stroke="#4F33D9" strokeWidth="2" strokeLinejoin="round" />
                  </svg>
                  Online meeting
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <p className="m-0 max-w-[420px] text-[15px] leading-[22px]" style={{ color: t.inkSoft }}>
                  Choose a time that suits you. The booking page opens in a new tab.
                </p>
                <PlatformButton href={PLATFORM_BOOKING_URL} external className="w-full sm:w-fit">
                  Schedule a demo meeting
                </PlatformButton>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-4 p-6 lg:p-12">
              <p className="m-0 text-[18px] font-medium" style={{ color: t.ink }}>Prefer to write?</p>
              <p className="m-0 text-[15px] leading-[22px]" style={{ color: t.inkSoft }}>
                Email us at{" "}
                <a href="mailto:riaan@clickmod.co.za" className="font-medium transition-colors duration-[140ms] hover:text-[var(--primary)]" style={{ color: t.ink }}>
                  riaan@clickmod.co.za
                </a>
                .
              </p>
              <p className="m-0 text-[15px] leading-[22px]" style={{ color: t.inkSoft }}>
                Or call{" "}
                <a href="tel:+27824168273" className="font-medium transition-colors duration-[140ms] hover:text-[var(--primary)]" style={{ color: t.ink }}>
                  +27 82 416 8273
                </a>
                , or{" "}
                <a
                  href="https://wa.me/27824168273"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium transition-colors duration-[140ms] hover:text-[var(--primary)]"
                  style={{ color: t.ink }}
                >
                  WhatsApp
                </a>
                {" "}the same number, if you prefer to speak to a person.
              </p>
            </div>
          </div>
        </PlatformContainer>
      </section>
      <PlatformSection>
        <SectionHeading eyebrow="WHAT HAPPENS NEXT" title="What happens" accent="after you book?" />
        <Steps
          columns={3}
          rule="ink"
          items={[
            { n: "STEP 01", title: "You get a confirmation email", rest: "with the meeting link.", body: "" },
            { n: "STEP 02", title: "We talk about your business,", rest: "your payment systems and your business customers.", body: "" },
            { n: "STEP 03", title: "We show you Recurv live,", rest: "focused on what matters to you.", body: "" },
          ]}
        />
      </PlatformSection>
      <FaqAccordion showCta={false} eyebrow="DEMO FAQS" title="Before your" accent="Recurv demo" items={faqs} />
    </>
  );
}
