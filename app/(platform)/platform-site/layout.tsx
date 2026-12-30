import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { PlatformFooter } from "@/components/platform/PlatformFooter";
import { PlatformHeader } from "@/components/platform/PlatformHeader";
import { isPlatformStagingHost, PLATFORM_URL } from "@/lib/platform/hosts";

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
    <div className="platform-site">
      <PlatformHeader />
      <main>{children}</main>
      <PlatformFooter />
    </div>
  );
}
