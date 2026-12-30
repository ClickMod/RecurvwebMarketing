import Link from "next/link";
import { ReactNode } from "react";
import { PlatformButton } from "@/components/platform/PlatformButton";
import { PlatformContainer } from "@/components/platform/PlatformContainer";
import { SectionHeading } from "@/components/platform/SectionHeading";
import { Eyebrow } from "@/components/platform/Eyebrow";
import { theme as t } from "@/components/theme";

export function PlatformSection({
  children,
  beige = false,
  className = "",
}: {
  children: ReactNode;
  beige?: boolean;
  className?: string;
}) {
  return (
    <section
      className={`py-14 lg:py-24 ${className}`}
      style={beige ? { background: t.surfaceAlt } : undefined}
    >
      <PlatformContainer>{children}</PlatformContainer>
    </section>
  );
}

export function BenefitGrid({
  items,
  variant = "bordered",
}: {
  items: { n?: string; kicker?: string; title: string; body: string; icon?: ReactNode }[];
  variant?: "bordered" | "cards";
}) {
  if (variant === "cards") {
    return (
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        {items.map((item) => (
          <article key={item.title} className="flex flex-col gap-3.5 rounded-xl bg-white p-6 lg:p-8">
            {item.n || item.kicker ? (
              <p className="m-0 text-[11px]" style={{ color: t.inkSoft, fontFamily: t.fontMono, letterSpacing: "0.1364em" }}>
                {item.n ?? item.kicker}
              </p>
            ) : null}
            <h3
              className="m-0"
              style={{
                fontSize: "var(--fs-platform-h3)",
                fontFamily: t.fontDisplay,
                fontWeight: 500,
                letterSpacing: "-0.02em",
                color: t.ink,
              }}
            >
              {item.title}
            </h3>
            <p className="m-0 text-[15px] leading-6" style={{ color: t.inkSoft }}>
              {item.body}
            </p>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className="mt-10 grid grid-cols-1 md:grid-cols-3" style={{ borderTop: `1px solid ${t.line}`, borderLeft: `1px solid ${t.line}` }}>
      {items.map((item) => (
        <article
          key={item.title}
          className="flex flex-col gap-4 border-b border-r p-6 lg:p-10"
          style={{ borderColor: t.line }}
        >
          {item.icon}
          {item.n || item.kicker ? (
            <p className="m-0 text-[11px]" style={{ color: t.inkSoft, fontFamily: t.fontMono, letterSpacing: "0.1364em" }}>
              {item.n ?? item.kicker}
            </p>
          ) : null}
          <h3
            className="m-0"
            style={{
              fontSize: "var(--fs-h3)",
              fontFamily: t.fontDisplay,
              fontWeight: 500,
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
              color: t.ink,
            }}
          >
            {item.title}
          </h3>
          <p className="m-0 text-[15px] leading-6" style={{ color: t.inkSoft }}>
            {item.body}
          </p>
        </article>
      ))}
    </div>
  );
}

export function PartsList({
  items,
}: {
  items: {
    n: string;
    title: string;
    body?: ReactNode;
    bullets?: string[];
    meta?: string;
    href?: string;
    linkLabel?: string;
    icon?: ReactNode;
  }[];
}) {
  return (
    <div className="mt-10 flex flex-col" style={{ borderTop: `1px solid ${t.line}` }}>
      {items.map((item) => {
        const hasAside = Boolean(item.meta || (item.href && item.linkLabel));
        const rowClass = hasAside
          ? "grid grid-cols-1 gap-4 border-b py-7 lg:grid-cols-[80px_360px_minmax(0,1fr)_328px] lg:items-start lg:gap-0"
          : "grid grid-cols-1 gap-4 border-b py-7 lg:grid-cols-[80px_360px_minmax(0,1fr)] lg:items-start lg:gap-0";
        const content = (
          <>
            <p className="m-0 text-[11px] leading-7" style={{ color: t.primary, fontFamily: t.fontMono, letterSpacing: "0.1364em" }}>
              {item.n}
            </p>
            <div className="flex items-start gap-3.5">
              {item.icon}
              <h3
                className="m-0"
                style={{
                  fontSize: "var(--fs-platform-h3)",
                  fontFamily: t.fontDisplay,
                  fontWeight: 500,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.25,
                  color: t.ink,
                }}
              >
                {item.title}
              </h3>
            </div>
            <div className={`flex flex-col gap-2 ${hasAside ? "lg:pr-10" : ""}`}>
              {item.body ? (
                <div className="text-[15px] leading-6" style={{ color: t.inkSoft }}>
                  {item.body}
                </div>
              ) : null}
              {item.bullets ? (
                <ul className="m-0 flex list-none flex-col gap-0 p-0 text-[15px] leading-6" style={{ color: t.inkSoft }}>
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </div>
            {hasAside ? (
              <div className="flex flex-col items-start gap-2.5 lg:items-end">
                {item.meta ? (
                  <span
                    className="rounded-full px-2.5 py-1 text-[10px]"
                    style={{ background: t.lavender, color: t.primary, fontFamily: t.fontMono, letterSpacing: "0.1em" }}
                  >
                    {item.meta}
                  </span>
                ) : null}
                {item.href && item.linkLabel ? (
                  <span className="text-[14px] font-medium text-[var(--ink)] transition-colors duration-150 group-hover:text-[var(--primary)]">
                    {item.linkLabel}
                  </span>
                ) : null}
              </div>
            ) : null}
          </>
        );

        if (item.href) {
          return (
            <Link
              key={item.title}
              href={item.href}
              className={`group ${rowClass} -mx-3 cursor-pointer px-3 no-underline transition-colors duration-150 hover:bg-[rgba(79,51,217,0.06)]`}
              style={{ borderColor: t.line, color: "inherit" }}
            >
              {content}
            </Link>
          );
        }

        return (
          <article key={item.title} className={rowClass} style={{ borderColor: t.line }}>
            {content}
          </article>
        );
      })}
    </div>
  );
}

export function Steps({
  items,
  columns,
  rule = "progress",
}: {
  items: { n: string; title: string; body: string; rest?: string }[];
  columns?: 3 | 4 | 5;
  rule?: "progress" | "ink";
}) {
  const cols = columns ?? (items.length === 5 ? 5 : items.length === 3 ? 3 : 4);
  const colClass =
    cols === 5
      ? "lg:grid-cols-5"
      : cols === 3
        ? "lg:grid-cols-3"
        : "lg:grid-cols-4";
  const titleSize = rule === "ink" ? "var(--fs-h3)" : "var(--fs-platform-h3)";

  return (
    <div
      className={`mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 ${colClass} lg:gap-0 ${rule === "ink" ? "border-t-2 pt-0" : ""}`}
      style={rule === "ink" ? { borderColor: t.ink } : undefined}
    >
      {items.map((item, index) => (
          <article
            key={item.n}
            className={`flex flex-col gap-3.5 pt-6 lg:pr-8 ${rule === "progress" ? "border-t-2" : ""}`}
            style={rule === "progress" ? { borderColor: index === 0 ? t.primary : t.lineStrong } : undefined}
          >
            <p className="m-0 text-[11px]" style={{ color: t.primary, fontFamily: t.fontMono, letterSpacing: "0.1364em" }}>
              {item.n}
            </p>
            <h3
              className="m-0"
              style={{
                fontSize: titleSize,
                fontFamily: t.fontDisplay,
                fontWeight: 500,
                letterSpacing: "-0.02em",
                color: t.ink,
              }}
            >
              {item.title}
              {item.rest ? (
                <span style={{ color: t.inkSoft, fontWeight: 400 }}> {item.rest}</span>
              ) : null}
            </h3>
            {item.body ? (
              <p className="m-0 text-[15px] leading-6" style={{ color: t.inkSoft }}>
                {item.body}
              </p>
            ) : null}
          </article>
      ))}
    </div>
  );
}

export function ProofBar() {
  return (
    <PlatformSection>
      <div
        className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-[200px_minmax(0,480px)_1fr] lg:items-center lg:gap-12 lg:py-9"
        style={{ borderTop: `1px solid ${t.line}`, borderBottom: `1px solid ${t.line}` }}
      >
        <div className="flex items-center gap-3">
          <span className="h-3 w-3 rounded-full" style={{ background: t.live }} />
          <Eyebrow tone="muted">LIVE TODAY</Eyebrow>
        </div>
        <h2
          className="m-0"
          style={{
            fontSize: "var(--fs-platform-proof)",
            fontFamily: t.fontDisplay,
            fontWeight: 500,
            letterSpacing: "-0.03em",
            lineHeight: 1.2,
            color: t.ink,
          }}
        >
          Proven and live in South Africa.
        </h2>
        <p className="m-0 text-[16px] leading-7 lg:text-[17px] lg:leading-[27px]" style={{ color: t.inkSoft }}>
          The core Recurv platform runs in the South African market today, where we offer it as our own product.
        </p>
      </div>
    </PlatformSection>
  );
}

export function DarkPanel({
  children,
  padding = "default",
}: {
  children: ReactNode;
  padding?: "default" | "roomy";
}) {
  return (
    <div
      className={`rounded-2xl px-5 py-10 ${padding === "roomy" ? "lg:p-16" : "lg:p-14"}`}
      style={{ background: t.surfaceDeep }}
    >
      {children}
    </div>
  );
}

export function DarkHeading({
  eyebrow,
  title,
  accent,
  size = "default",
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  size?: "default" | "founder";
}) {
  return (
    <div className="flex flex-col gap-5">
      <Eyebrow tone="lilac">{eyebrow}</Eyebrow>
      <h2
        className="m-0"
        style={{
          fontSize: size === "founder" ? "var(--fs-platform-founder)" : "var(--fs-platform-dark)",
          fontFamily: t.fontDisplay,
          fontWeight: 500,
          letterSpacing: "-0.035em",
          lineHeight: 1.05,
          color: t.inkOnDeep,
        }}
      >
        {title}
        {accent ? (
          <>
            {" "}
            <span style={{ color: t.lilac }}>{accent}</span>
          </>
        ) : null}
      </h2>
    </div>
  );
}

export function FaqAccordion({
  eyebrow,
  title,
  accent,
  items,
  showCta = true,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  items: { q: string; a: string }[];
  showCta?: boolean;
}) {
  return (
    <PlatformSection>
      <div className="grid grid-cols-1 gap-10 border-t pt-10 lg:grid-cols-[480px_1fr] lg:gap-16 lg:pt-16" style={{ borderColor: t.line }}>
        <div className="flex flex-col gap-5">
          <Eyebrow tone="violet">{eyebrow}</Eyebrow>
          <h2
            className="m-0"
            style={{
              fontSize: "var(--fs-platform-h2)",
              fontFamily: t.fontDisplay,
              fontWeight: 500,
              letterSpacing: "-0.035em",
              lineHeight: 1.04,
              color: t.ink,
            }}
          >
            {title}
            {accent ? (
              <>
                {" "}
                <span style={{ color: t.primary }}>{accent}</span>
              </>
            ) : null}
          </h2>
          {showCta ? (
            <PlatformButton href="/book-a-demo" className="w-fit">
              Book a demo
            </PlatformButton>
          ) : null}
        </div>
        <div className="flex flex-col" style={{ borderTop: `1px solid ${t.line}` }}>
          {items.map((item, index) => (
            <details key={item.q} open={index === 0} className="group border-b py-6" style={{ borderColor: t.line }}>
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-[18px] font-medium" style={{ color: t.ink, letterSpacing: "-0.01em" }}>
                {item.q}
                <span className="font-normal" style={{ color: t.primary, fontFamily: t.fontMono }}>
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <p className="mt-2.5 mb-0 max-w-[680px] text-[15px] leading-6" style={{ color: t.inkSoft }}>
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </PlatformSection>
  );
}

export function RelatedPages({ links }: { links: { href: string; label: string }[] }) {
  return (
    <section className="pb-6">
      <PlatformContainer>
        <div className="flex flex-col gap-4 border-t pt-8 sm:flex-row sm:items-center" style={{ borderColor: t.line }}>
          <p className="m-0 w-[200px] shrink-0 text-[11px]" style={{ color: t.inkSoft, fontFamily: t.fontMono, letterSpacing: "0.1364em" }}>
            RELATED PAGES
          </p>
          <div className="flex flex-wrap gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center rounded-full border border-[rgba(15,14,20,0.15)] px-[18px] py-2.5 text-[14px] font-medium text-[var(--ink)] no-underline transition-[border-color,color,transform] duration-[140ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-px hover:border-[var(--primary)] hover:text-[var(--primary)]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </PlatformContainer>
    </section>
  );
}

export function FinalCta({ title, accent, body }: { title: string; accent?: string; body: string }) {
  return (
    <section className="py-16 lg:py-[120px]">
      <PlatformContainer className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_528px] lg:items-center">
        <div className="flex flex-col gap-7">
          <h2
            className="m-0"
            style={{
              fontSize: "var(--fs-platform-cta)",
              fontFamily: t.fontDisplay,
              fontWeight: 500,
              letterSpacing: "-0.04em",
              lineHeight: 1,
              color: t.ink,
            }}
          >
            {title}
            {accent ? (
              <>
                {" "}
                <span style={{ color: t.primary }}>{accent}</span>
              </>
            ) : null}
          </h2>
          <p className="m-0 max-w-[540px] text-[17px] leading-7 lg:text-[19px] lg:leading-[29px]" style={{ color: t.inkSoft }}>
            {body}
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <PlatformButton href="/book-a-demo" className="w-full">
            Book a demo
          </PlatformButton>
          <PlatformButton href="/platform-overview" variant="secondary" className="w-full">
            Take the platform overview to your team
          </PlatformButton>
          <p className="m-0 pt-1.5 text-[13px] leading-5" style={{ color: t.inkSoft }}>
            Or email{" "}
            <a href="mailto:riaan@clickmod.co.za" className="font-medium transition-colors duration-[140ms] hover:text-[var(--primary)]" style={{ color: t.ink }}>
              riaan@clickmod.co.za
            </a>
          </p>
        </div>
      </PlatformContainer>
    </section>
  );
}

export function SplitHero({
  eyebrow,
  title,
  accent,
  body,
  primaryHref = "/book-a-demo",
  primaryLabel = "Book a demo",
  secondaryHref,
  secondaryLabel,
  visual,
  chips,
  layout,
  showCta = true,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  body: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  visual?: ReactNode;
  chips?: string[];
  layout?: "visual" | "split";
  showCta?: boolean;
}) {
  const mode = layout ?? (visual ? "visual" : "split");
  const headingSize = mode === "visual" && visual ? "var(--fs-platform-product)" : "var(--fs-platform-h1)";
  const homeHero = Boolean(visual) && chips && chips.includes("RECONCILIATION");

  if (mode === "split") {
    return (
      <section className="pb-12 pt-12 lg:pb-[72px] lg:pt-24">
        <PlatformContainer className="flex flex-col gap-7">
          <Eyebrow tone="muted">{eyebrow}</Eyebrow>
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[minmax(0,720px)_minmax(0,520px)] lg:justify-between">
            <h1
              className="m-0"
              style={{
                fontSize: "var(--fs-platform-h1)",
                fontFamily: t.fontDisplay,
                fontWeight: 500,
                letterSpacing: "-0.04em",
                lineHeight: 1.03,
                color: t.ink,
              }}
            >
              {title}
              {accent ? (
                <>
                  {" "}
                  <span style={{ color: t.primary }}>{accent}</span>
                </>
              ) : null}
            </h1>
            <div className="flex flex-col gap-7">
              <p className="m-0 text-[17px] leading-7 lg:text-[18px] lg:leading-7" style={{ color: t.inkSoft }}>
                {body}
              </p>
              {showCta ? (
                <div className="flex flex-col gap-3 sm:flex-row">
                  <PlatformButton href={primaryHref}>{primaryLabel}</PlatformButton>
                  {secondaryHref && secondaryLabel ? (
                    <PlatformButton href={secondaryHref} variant="secondary">
                      {secondaryLabel}
                    </PlatformButton>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </PlatformContainer>
      </section>
    );
  }

  return (
    <section className="py-12 lg:py-24">
      <PlatformContainer className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,640px)_minmax(0,632px)] lg:gap-14">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-7">
            <Eyebrow tone="muted">{eyebrow}</Eyebrow>
            <h1
              className="m-0"
              style={{
                fontSize: homeHero ? "var(--fs-platform-hero)" : headingSize,
                fontFamily: t.fontDisplay,
                fontWeight: 500,
                letterSpacing: "-0.04em",
                lineHeight: 1,
                color: t.ink,
              }}
            >
              {title}
              {accent ? (
                <>
                  {" "}
                  <span style={{ color: t.primary }}>{accent}</span>
                </>
              ) : null}
            </h1>
          </div>
          <p className="m-0 max-w-[580px] text-[17px] leading-7 lg:text-[19px] lg:leading-[29px]" style={{ color: t.inkSoft }}>
            {body}
          </p>
          {showCta ? (
            <div className="flex flex-col gap-3 pt-1.5 sm:flex-row">
              <PlatformButton href={primaryHref}>{primaryLabel}</PlatformButton>
              {secondaryHref && secondaryLabel ? (
                <PlatformButton href={secondaryHref} variant="secondary">
                  {secondaryLabel}
                </PlatformButton>
              ) : null}
            </div>
          ) : null}
          {chips ? (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t pt-4" style={{ borderColor: t.line }}>
              {chips.map((chip, index) => (
                <span key={chip} className="flex items-center gap-4">
                  {index > 0 ? (
                    <span className="text-[11px]" style={{ color: t.inkSoft, fontFamily: t.fontMono }}>
                      ·
                    </span>
                  ) : null}
                  <span className="text-[11px]" style={{ color: t.primary, fontFamily: t.fontMono, letterSpacing: "0.1364em" }}>
                    {chip}
                  </span>
                </span>
              ))}
            </div>
          ) : null}
        </div>
        {visual}
      </PlatformContainer>
    </section>
  );
}

export { SectionHeading };
