import type { Metadata } from "next";
import { PlatformJsonLd } from "@/components/platform/JsonLd";
import { PlatformContainer } from "@/components/platform/PlatformContainer";
import {
  FaqAccordion,
  PlatformSection,
  SectionHeading,
  SplitHero,
  Steps,
} from "@/components/platform/sections";
import { getBookingEmbedUrl } from "@/lib/platform/booking";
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
  const embedUrl = getBookingEmbedUrl();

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
          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border lg:grid-cols-[420px_1fr]" style={{ borderColor: t.line }}>
            <div className="flex flex-col justify-between gap-10 p-6 lg:p-12" style={{ background: t.surfaceAlt }}>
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
              <div className="border-t pt-6" style={{ borderColor: t.line }}>
                <p className="m-0 text-[15px] font-medium" style={{ color: t.ink }}>Prefer to write?</p>
                <p className="mt-1.5 mb-0 text-[15px]" style={{ color: t.inkSoft }}>
                  Email us at{" "}
                  <a href="mailto:riaan@clickmod.co.za" className="font-medium transition-colors duration-[140ms] hover:text-[var(--primary)]" style={{ color: t.ink }}>
                    riaan@clickmod.co.za
                  </a>
                  .
                </p>
              </div>
            </div>
            <div className="flex min-h-[320px] flex-col gap-6 p-6 lg:p-12">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="m-0 text-[18px] font-medium">Select a date and time</p>
                <span
                  className="w-fit rounded-full px-2.5 py-1 text-[10px]"
                  style={{ background: t.lavender, color: t.primary, fontFamily: t.fontMono, letterSpacing: "0.1em" }}
                >
                  BOOKING TOOL SUPPLIED DURING DEVELOPMENT
                </span>
              </div>
              {embedUrl ? (
                <iframe
                  title="Book a demo calendar"
                  src={embedUrl}
                  className="min-h-[420px] w-full rounded-xl border"
                  style={{ borderColor: t.line }}
                />
              ) : (
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,460px)_minmax(0,318px)]">
                  <div
                    className="flex min-h-[280px] flex-col items-center justify-center gap-3 rounded-xl border border-dashed px-6 text-center lg:min-h-[320px]"
                    style={{ borderColor: t.line }}
                  >
                    <svg width="36" height="36" viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="3" y="4" width="18" height="18" rx="2" fill="none" stroke="#A89BF0" strokeWidth="1.5" />
                      <path d="M16 2v4M8 2v4M3 10h18" fill="none" stroke="#A89BF0" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                    <p className="m-0 text-[10px]" style={{ color: t.inkSoft, fontFamily: t.fontMono, letterSpacing: "0.1em" }}>
                      BOOKING CALENDAR
                    </p>
                  </div>
                  <div className="flex flex-col gap-3">
                    {["Name", "Work email", "Company", "Company type", "Country"].map((label) => (
                      <div key={label} className="flex flex-col gap-1.5">
                        <p className="m-0 text-[13px] font-medium">{label}</p>
                        <div className="flex h-10 items-center rounded-md border px-3 text-[14px]" style={{ borderColor: t.lineStrong, color: t.inkSoft }}>
                          {label === "Company type" ? "Bank" : null}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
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
