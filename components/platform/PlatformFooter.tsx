import Link from "next/link";
import { PlatformContainer } from "@/components/platform/PlatformContainer";
import { theme as t } from "@/components/theme";

const COLUMNS = [
  {
    title: "PLATFORM",
    links: [
      { href: "/platform", label: "Platform overview" },
      { href: "/platform/back-office", label: "Back office and accounting" },
      { href: "/platform/merchant-portal", label: "Merchant portal" },
      { href: "/platform/consumer-channels", label: "Consumer sign-up and channels" },
      { href: "/platform/api", label: "API and MCP" },
      { href: "/platform/deployment", label: "Deployment and support" },
    ],
  },
  {
    title: "SOLUTIONS",
    links: [
      { href: "/solutions/banks", label: "Banks" },
      { href: "/solutions/payment-processors", label: "Payment processors" },
      { href: "/solutions/mobile-money-operators", label: "Mobile money operators" },
    ],
  },
  {
    title: "COMPANY",
    links: [
      { href: "/about", label: "About" },
      { href: "/book-a-demo", label: "Book a demo" },
    ],
  },
  {
    title: "RESOURCES",
    links: [],
  },
];

export function PlatformFooter() {
  return (
    <footer className="pb-[env(safe-area-inset-bottom)] pt-12" style={{ borderTop: `1px solid ${t.line}` }}>
      <PlatformContainer className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[294px_repeat(4,minmax(0,210px))] lg:gap-12">
        <div className="flex max-w-[280px] flex-col gap-4 pt-4">
          <p className="m-0 text-[13.5px] leading-[22px]" style={{ color: t.inkSoft }}>
            White label recurring payments platform for banks, payment processors and mobile money operators.
          </p>
          <div className="flex flex-col gap-2">
            <a href="mailto:riaan@clickmod.co.za" className="text-[14px] leading-[21px]" style={{ color: t.ink }}>
              riaan@clickmod.co.za
            </a>
            <a href="tel:+27824168273" className="text-[14px] leading-[21px]" style={{ color: t.ink }}>
              +27 82 416 8273
            </a>
          </div>
        </div>
        {COLUMNS.map((column) => (
          <div key={column.title} className="flex flex-col gap-3.5">
            <p
              className="m-0 text-[11px]"
              style={{ color: t.inkSoft, fontFamily: t.fontMono, letterSpacing: "0.1364em" }}
            >
              {column.title}
            </p>
            <div className="flex flex-col gap-2.5">
              {column.links.map((link) => (
                <Link key={link.href} href={link.href} className="text-[14px] leading-[21px]" style={{ color: t.ink }}>
                  {link.label}
                </Link>
              ))}
              {column.title === "RESOURCES" ? (
                <a
                  href="https://recurv.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[14px] leading-[21px]"
                  style={{ color: t.ink }}
                >
                  Recurv in South Africa ↗
                </a>
              ) : null}
            </div>
          </div>
        ))}
      </PlatformContainer>
      <PlatformContainer className="overflow-hidden pt-[72px] pb-0">
        <p
          className="m-0"
          style={{
            fontSize: "var(--fs-platform-mark)",
            fontFamily: t.fontDisplay,
            fontWeight: 600,
            letterSpacing: "-0.05em",
            lineHeight: 0.8,
            color: t.ink,
          }}
        >
          Recurv<span style={{ color: t.primary }}>.</span>
        </p>
      </PlatformContainer>
      <div style={{ borderTop: `1px solid ${t.line}` }}>
        <PlatformContainer className="flex flex-col gap-2 py-6 text-[12px] leading-[18px] sm:flex-row sm:items-center sm:gap-4">
          <p className="m-0" style={{ color: t.inkSoft }}>
            © 2026 Recurv.Tech Pty Ltd · South Africa · 🇿🇦
          </p>
          <p className="m-0" style={{ color: t.inkSoft }}>
            Powered by{" "}
            <a href="https://clickmod.co.za" target="_blank" rel="noopener noreferrer" className="font-semibold" style={{ color: t.primary }}>
              Clickmod
            </a>
          </p>
        </PlatformContainer>
      </div>
    </footer>
  );
}
