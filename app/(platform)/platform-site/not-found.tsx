import type { Metadata } from "next";
import { PlatformButton } from "@/components/platform/PlatformButton";
import { PlatformContainer } from "@/components/platform/PlatformContainer";
import { theme as t } from "@/components/theme";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | Recurv" },
  robots: { index: false, follow: true },
};

export default function PlatformNotFound() {
  return (
    <section className="py-20">
      <PlatformContainer className="flex flex-col gap-5">
        <h1
          className="m-0"
          style={{
            fontSize: "var(--fs-platform-h1)",
            fontFamily: t.fontDisplay,
            fontWeight: 500,
            color: t.ink,
          }}
        >
          Page not found
        </h1>
        <PlatformButton href="/">Back to the platform home</PlatformButton>
      </PlatformContainer>
    </section>
  );
}
