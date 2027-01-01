import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { PlatformFooter } from "@/components/platform/PlatformFooter";
import { PlatformHeader } from "@/components/platform/PlatformHeader";
import { isPlatformStagingHost, PLATFORM_URL } from "@/lib/platform/hosts";

const PLATFORM_GTM_ID = "GTM-MCMPPW4C";
const PLATFORM_GA_ID = "G-JFQQBWS5PG";

export async function generateMetadata(): Promise<Metadata> {
  const headerStore = await headers();
  const host = headerStore.get("x-forwarded-host") ?? headerStore.get("host");
  return {
    metadataBase: new URL(PLATFORM_URL),
    robots: isPlatformStagingHost(host) ? { index: false, follow: false } : undefined,
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0F0E14",
};

export default function PlatformLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <GoogleTagManager gtmId={PLATFORM_GTM_ID} />
      <GoogleAnalytics gaId={PLATFORM_GA_ID} />
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${PLATFORM_GTM_ID}`}
          className="invisible hidden h-0 w-0"
          title="Google Tag Manager"
        />
      </noscript>
      <div className="platform-site">
        <PlatformHeader />
        <main>{children}</main>
        <PlatformFooter />
      </div>
    </>
  );
}
