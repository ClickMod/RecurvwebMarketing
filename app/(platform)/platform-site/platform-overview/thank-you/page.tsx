import type { Metadata } from "next";
import { OverviewDownload } from "@/components/platform/OverviewDownload";
import { PlatformButton } from "@/components/platform/PlatformButton";
import { PlatformContainer } from "@/components/platform/PlatformContainer";
import { PLATFORM_SEO, platformMetadata } from "@/lib/platform/seo";
import { theme as t } from "@/components/theme";

export const metadata: Metadata = platformMetadata(PLATFORM_SEO.overviewThanks);

export default function OverviewThankYouPage() {
  const pdfUrl = process.env.PLATFORM_OVERVIEW_PDF_URL?.trim()
    ? "/api/platform/overview-file"
    : null;

  return (
    <section className="py-16 lg:py-24">
      <OverviewDownload pdfUrl={pdfUrl} />
      <PlatformContainer>
        <div className="grid grid-cols-1 gap-8 rounded-2xl px-6 py-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:px-16 lg:py-16" style={{ background: t.surfaceDeep }}>
          <div className="flex flex-col gap-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-full" style={{ background: t.primary }}>
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <h1
              className="m-0"
              style={{
                fontSize: "var(--fs-platform-product)",
                fontFamily: t.fontDisplay,
                fontWeight: 500,
                letterSpacing: "-0.04em",
                color: t.inkOnDeep,
              }}
            >
              Your Recurv platform overview <span style={{ color: t.lilac }}>is ready</span>
            </h1>
            <p className="m-0 text-[16px] leading-7 lg:text-[18px] lg:leading-7" style={{ color: t.inkOnDeepSoft }}>
              Your download starts now. If it does not, use the link below.
            </p>
            {pdfUrl ? (
              <a href={pdfUrl} className="inline-flex items-center gap-2.5 text-[15px] font-medium underline transition-colors duration-[140ms] hover:text-[#A89BF0]" style={{ color: t.inkOnDeep }}>
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 15V3M7 10l5 5 5-5M5 21h14" fill="none" stroke="#A89BF0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Download the overview (PDF)
              </a>
            ) : (
              <div>
                <p className="m-0 inline-flex items-center gap-2.5 text-[15px] font-medium underline" style={{ color: t.inkOnDeep }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 15V3M7 10l5 5 5-5M5 21h14" fill="none" stroke="#A89BF0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Download the overview (PDF)
                </p>
                <p className="mt-2 mb-0 text-[13px]" style={{ color: t.inkOnDeepSoft }}>
                  The PDF file is not connected yet.
                </p>
              </div>
            )}
          </div>
          <div className="flex flex-col gap-4">
            <p className="m-0 text-[15px] leading-6" style={{ color: t.inkOnDeepSoft }}>
              Want to see it working? Book an online demo.
            </p>
            <PlatformButton href="/book-a-demo" variant="onDark">
              Book a demo
            </PlatformButton>
          </div>
        </div>
      </PlatformContainer>
    </section>
  );
}
