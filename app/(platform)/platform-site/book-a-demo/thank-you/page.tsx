import type { Metadata } from "next";
import { PlatformButton } from "@/components/platform/PlatformButton";
import { PlatformContainer } from "@/components/platform/PlatformContainer";
import { PLATFORM_SEO, platformMetadata } from "@/lib/platform/seo";
import { theme as t } from "@/components/theme";

export const metadata: Metadata = platformMetadata(PLATFORM_SEO.demoThanks);

export default function DemoThankYouPage() {
  return (
    <section className="py-16 lg:py-24">
      <PlatformContainer>
        <div
          className="grid grid-cols-1 gap-8 rounded-2xl px-6 py-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:px-16 lg:py-16"
          style={{ background: t.surfaceDeep }}
        >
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
              Your Recurv demo <span style={{ color: t.lilac }}>is booked</span>
            </h1>
            <p className="m-0 text-[16px] leading-7 lg:text-[18px] lg:leading-7" style={{ color: t.inkOnDeepSoft }}>
              We sent the meeting details to your email. In the meantime, you can take the platform overview to your team.
            </p>
          </div>
          <PlatformButton href="/platform-overview" variant="onDark">
            Take the platform overview to your team
          </PlatformButton>
        </div>
      </PlatformContainer>
    </section>
  );
}
