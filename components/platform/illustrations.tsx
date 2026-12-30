import { ReactNode } from "react";
import { theme as t } from "@/components/theme";

function Caption({ children }: { children: string }) {
  return (
    <p className="m-0 text-[11px]" style={{ color: t.inkSoft, fontFamily: t.fontMono, letterSpacing: "0.0909em" }}>
      {children}
    </p>
  );
}

function StatusPill({
  children,
  tone,
}: {
  children: string;
  tone: "collected" | "retry" | "muted" | "active" | "review" | "lavender";
}) {
  const styles =
    tone === "collected"
      ? { background: t.collectedBg, color: t.collectedInk }
      : tone === "retry"
        ? { background: t.lavender, color: t.primary }
        : tone === "active"
          ? { background: t.activeBg, color: t.activeInk }
          : tone === "review"
            ? { background: t.reviewBg, color: t.reviewInk }
            : tone === "lavender"
              ? { background: t.lavender, color: t.primary }
              : { background: t.pillMuted, color: t.inkSoft };

  return (
    <span
      className="inline-flex rounded-full px-2.5 py-[3px] text-[10px]"
      style={{ ...styles, fontFamily: t.fontMono, letterSpacing: "0.08em" }}
    >
      {children}
    </span>
  );
}

function PortalChrome({
  suffix,
  nav,
  active,
  children,
}: {
  suffix: string;
  nav: string[];
  active: string;
  children: ReactNode;
}) {
  return (
    <figure className="m-0 flex flex-col gap-3" aria-label={`Illustration of Bank ABC ${suffix}, with sample data`}>
      <div
        className="overflow-hidden rounded-xl border"
        style={{ borderColor: t.line, background: "#FFFFFF", boxShadow: "0px 24px 48px -24px rgba(15,14,20,0.2)" }}
      >
        <div className="flex items-center justify-between gap-3 px-4 py-4 sm:px-6" style={{ background: t.bankBar }}>
          <div className="flex items-center gap-2.5">
            <span className="h-5 w-5 rounded" style={{ background: t.bankMark }} />
            <p className="m-0 text-[15px] font-semibold text-white" style={{ letterSpacing: "-0.01em" }}>
              Bank ABC <span className="font-normal text-white/70">{suffix}</span>
            </p>
          </div>
          <div className="hidden gap-5 text-[13px] sm:flex">
            {nav.map((item) => (
              <span key={item} className={item === active ? "font-medium text-white" : "text-white/70"}>
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-5 p-4 sm:p-6">{children}</div>
      </div>
      <Caption>SAMPLE BANK BRAND · ILLUSTRATIVE DATA</Caption>
    </figure>
  );
}

export function MerchantPortalVisual() {
  return (
    <PortalChrome suffix="Business" nav={["Collections", "Plans", "Invoices", "Payouts"]} active="Collections">
      <div className="flex items-end justify-between gap-3">
        <div className="flex flex-col gap-1.5">
          <p className="m-0 text-[11px]" style={{ color: t.inkSoft, fontFamily: t.fontMono, letterSpacing: "0.0909em" }}>
            MERCHANT · LAKESIDE FITNESS CO.
          </p>
          <p className="m-0 text-[20px] font-medium sm:text-[22px]" style={{ color: t.ink, letterSpacing: "-0.02em" }}>
            Collections this cycle
          </p>
        </div>
        <span className="rounded-md px-3.5 py-2 text-[13px] font-medium text-white" style={{ background: t.bankBar }}>
          New plan
        </span>
      </div>
      <div className="grid grid-cols-1 overflow-hidden rounded-lg border sm:grid-cols-3" style={{ borderColor: t.line }}>
        {[
          ["ACTIVE MANDATES", "1,284"],
          ["INVOICES SENT", "342"],
          ["NEXT PAYOUT", "Fri 08:00"],
        ].map(([label, value]) => (
          <div key={label} className="flex flex-col gap-1.5 border-b p-4 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0" style={{ borderColor: t.line }}>
            <p className="m-0 text-[10px]" style={{ color: t.inkSoft, fontFamily: t.fontMono, letterSpacing: "0.1em" }}>
              {label}
            </p>
            <p className="m-0 text-[24px] font-medium" style={{ color: t.ink, letterSpacing: "-0.02em" }}>
              {value}
            </p>
          </div>
        ))}
      </div>
      <div className="flex flex-col">
        {[
          ["A. Mokoena", "Monthly membership", "450.00", "COLLECTED", "collected"],
          ["J. Okafor", "Personal training", "1,200.00", "RETRY SCHEDULED", "retry"],
          ["S. Naidoo", "Annual plan", "4,800.00", "MANDATE APPROVED", "muted"],
        ].map(([person, plan, amount, status, tone]) => (
          <div
            key={person}
            className="grid grid-cols-2 items-center gap-2 border-b py-3 sm:grid-cols-[190px_170px_100px_auto]"
            style={{ borderColor: t.line }}
          >
            <span className="text-[14px] font-medium" style={{ color: t.ink }}>{person}</span>
            <span className="text-[13px]" style={{ color: t.inkSoft }}>{plan}</span>
            <span className="text-[13px]" style={{ color: t.ink, fontFamily: t.fontMono }}>{amount}</span>
            <StatusPill tone={tone as "collected" | "retry" | "muted"}>{status}</StatusPill>
          </div>
        ))}
      </div>
    </PortalChrome>
  );
}

export function BackOfficeVisual() {
  return (
    <PortalChrome suffix="Back office" nav={["Merchants", "Payment runs", "Ledger", "Payouts"]} active="Merchants">
      <div className="flex items-end justify-between gap-3">
        <div className="flex flex-col gap-1.5">
          <p className="m-0 text-[11px]" style={{ color: t.inkSoft, fontFamily: t.fontMono, letterSpacing: "0.0909em" }}>
            BACK OFFICE · OPERATIONS
          </p>
          <p className="m-0 text-[20px] font-medium sm:text-[22px]" style={{ color: t.ink, letterSpacing: "-0.02em" }}>
            Merchants
          </p>
        </div>
        <span className="rounded-md px-3.5 py-2 text-[13px] font-medium text-white" style={{ background: t.bankBar }}>
          Review applications
        </span>
      </div>
      <div className="grid grid-cols-1 overflow-hidden rounded-lg border sm:grid-cols-3" style={{ borderColor: t.line }}>
        {[
          ["ACTIVE MERCHANTS", "148"],
          ["AWAITING APPROVAL", "6"],
          ["TO RECONCILE", "3 items"],
        ].map(([label, value]) => (
          <div key={label} className="flex flex-col gap-1.5 border-b p-4 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0" style={{ borderColor: t.line }}>
            <p className="m-0 text-[10px]" style={{ color: t.inkSoft, fontFamily: t.fontMono, letterSpacing: "0.1em" }}>
              {label}
            </p>
            <p className="m-0 text-[24px] font-medium" style={{ color: t.ink, letterSpacing: "-0.02em" }}>
              {value}
            </p>
          </div>
        ))}
      </div>
      <div className="flex flex-col">
        {[
          ["Lakeside Fitness Co.", "Tiered fee", "Weekly", "ACTIVE", "collected"],
          ["Hillcrest Academy", "Flat fee", "Monthly", "AWAITING APPROVAL", "retry"],
          ["Metro Cover", "Percentage fee", "Daily", "DETAILS CHANGE", "muted"],
        ].map(([name, fee, cycle, status, tone]) => (
          <div
            key={name}
            className="grid grid-cols-2 items-center gap-2 border-b py-3 sm:grid-cols-[190px_170px_100px_auto]"
            style={{ borderColor: t.line }}
          >
            <span className="text-[14px] font-medium" style={{ color: t.ink }}>{name}</span>
            <span className="text-[13px]" style={{ color: t.inkSoft }}>{fee}</span>
            <span className="text-[13px]" style={{ color: t.ink, fontFamily: t.fontMono }}>{cycle}</span>
            <StatusPill tone={tone as "collected" | "retry" | "muted"}>{status}</StatusPill>
          </div>
        ))}
      </div>
    </PortalChrome>
  );
}

function Connector() {
  return (
    <div className="flex h-10 justify-around px-8 sm:px-20">
      {[0, 1, 2].map((key) => (
        <svg key={key} width="10" height="40" viewBox="0 0 10 40" aria-hidden="true">
          <circle cx="5" cy="4" r="3" fill="#A89BF0" />
          <path d="M5 8v24" stroke="#A89BF0" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="5" cy="36" r="3" fill="#A89BF0" />
        </svg>
      ))}
    </div>
  );
}

export function LayerDiagram() {
  return (
    <div className="flex flex-col" role="img" aria-label="Illustration of Recurv sitting on top of existing payment systems">
      <div className="flex items-center justify-between gap-4 rounded-xl border border-dashed px-6 py-5" style={{ borderColor: "rgba(246,245,240,0.14)" }}>
        <div className="flex flex-col gap-1">
          <p className="m-0 text-[10px]" style={{ color: "rgba(246,245,240,0.6)", fontFamily: t.fontMono, letterSpacing: "0.12em" }}>LAYER 1</p>
          <p className="m-0 text-[18px] font-medium" style={{ color: t.inkOnDeep, letterSpacing: "-0.02em" }}>Your payment systems</p>
        </div>
        <p className="m-0 hidden text-[10px] sm:block" style={{ color: "rgba(246,245,240,0.6)", fontFamily: t.fontMono, letterSpacing: "0.12em" }}>STAYS AS IT IS</p>
      </div>
      <Connector />
      <div className="flex flex-col gap-4 rounded-xl p-6" style={{ background: t.primary }}>
        <div className="flex flex-col gap-1">
          <p className="m-0 text-[10px]" style={{ color: "rgba(255,255,255,0.7)", fontFamily: t.fontMono, letterSpacing: "0.12em" }}>LAYER 2 · NEW</p>
          <p className="m-0 text-[18px] font-medium text-white" style={{ letterSpacing: "-0.02em" }}>Recurv business value layer</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {["MANDATES", "BILLING", "COLLECTIONS", "RETRIES", "ACCOUNTING", "RECONCILIATION"].map((chip) => (
            <span
              key={chip}
              className="rounded-full border px-3 py-[5px] text-[11px] text-white"
              style={{ borderColor: "rgba(255,255,255,0.3)", fontFamily: t.fontMono, letterSpacing: "0.08em" }}
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
      <Connector />
      <div className="flex items-center justify-between gap-4 rounded-xl border px-6 py-5" style={{ background: "rgba(246,245,240,0.05)", borderColor: "rgba(246,245,240,0.14)" }}>
        <div className="flex flex-col gap-1">
          <p className="m-0 text-[10px]" style={{ color: "rgba(246,245,240,0.6)", fontFamily: t.fontMono, letterSpacing: "0.12em" }}>LAYER 3</p>
          <p className="m-0 text-[18px] font-medium" style={{ color: t.inkOnDeep, letterSpacing: "-0.02em" }}>Your business customers and their consumers</p>
        </div>
        <p className="m-0 hidden text-[10px] sm:block" style={{ color: "rgba(246,245,240,0.6)", fontFamily: t.fontMono, letterSpacing: "0.12em" }}>YOUR BRAND</p>
      </div>
    </div>
  );
}

export function ProductScreens({ children, columns = 3 }: { children: ReactNode; columns?: 3 | 4 }) {
  return (
    <div
      className={`grid grid-cols-1 gap-4 rounded-2xl p-4 sm:p-8 ${columns === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "lg:grid-cols-3"}`}
      style={{ background: t.surfaceAlt }}
    >
      {children}
    </div>
  );
}

export function FeatureCard({
  title,
  caption,
  children,
}: {
  title?: string;
  caption: string;
  children: ReactNode;
}) {
  return (
    <figure className="m-0 flex flex-col gap-3" aria-label={`Illustration of ${caption.toLowerCase()}, with sample data`}>
      <div
        className={`flex min-h-[260px] flex-col overflow-hidden rounded-[10px] border bg-white ${title ? "px-5 py-4" : "items-center px-3 py-3"}`}
        style={{ borderColor: t.line }}
      >
        <div className={`mb-2 flex w-full items-center gap-3 ${title ? "justify-between" : "justify-end"}`}>
          {title ? (
            <p className="m-0 text-[14px] font-medium" style={{ color: t.ink }}>{title}</p>
          ) : null}
          <span className="text-[9px]" style={{ color: t.inkSoft, fontFamily: t.fontMono, letterSpacing: "0.1em" }}>
            ILLUSTRATIVE DATA
          </span>
        </div>
        {children}
      </div>
      <figcaption className="text-[15px] font-medium" style={{ color: t.ink }}>
        {caption}
      </figcaption>
    </figure>
  );
}

export function BackOfficeScreens() {
  const merchants = [
    ["HL", "Harbour Lane Gym", "Active", "active"],
    ["KD", "Kestrel Dental Studio", "Active", "active"],
    ["BA", "Bluegum Music Academy", "Active", "active"],
    ["OS", "Oakridge Self Storage", "In review", "review"],
    ["FP", "Fernhill Pet Care", "Active", "active"],
  ] as const;

  return (
    <ProductScreens>
      <FeatureCard title="Merchants" caption="The merchant list">
        {merchants.map(([initials, name, status, tone]) => (
          <div key={name} className="flex items-center gap-2.5 border-t py-1.5" style={{ borderColor: t.line }}>
            <span className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold" style={{ background: t.lavender, color: t.primary }}>
              {initials}
            </span>
            <span className="min-w-0 flex-1 text-[13px]" style={{ color: t.ink }}>{name}</span>
            <span
              className="rounded-full px-2 py-0.5 text-[11px] font-medium"
              style={{
                background: tone === "review" ? t.reviewBg : t.activeBg,
                color: tone === "review" ? t.reviewInk : t.activeInk,
              }}
            >
              {status}
            </span>
          </div>
        ))}
      </FeatureCard>
      <FeatureCard title="Payment run · Monthly plans" caption="A payment run">
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-lg p-3" style={{ background: t.surfaceAlt }}>
            <p className="m-0 text-[9px]" style={{ color: t.inkSoft, fontFamily: t.fontMono, letterSpacing: "0.1em" }}>SCHEDULED</p>
            <p className="mt-1 mb-0 text-[15px] font-medium">Mon, 1 Feb 2027</p>
          </div>
          <div className="rounded-lg p-3" style={{ background: t.surfaceAlt }}>
            <p className="m-0 text-[9px]" style={{ color: t.inkSoft, fontFamily: t.fontMono, letterSpacing: "0.1em" }}>AMOUNT · 320 PAYMENTS</p>
            <p className="mt-1 mb-0 text-[15px] font-medium">USD 48,250.00</p>
          </div>
        </div>
        <p className="mt-3 mb-2 text-[9px]" style={{ color: t.inkSoft, fontFamily: t.fontMono, letterSpacing: "0.1em" }}>OUTCOME</p>
        <div className="flex h-2 overflow-hidden rounded-full">
          <span className="h-2 flex-[35]" style={{ background: t.primary }} />
          <span className="h-2 flex-1" style={{ background: t.retry }} />
        </div>
        <div className="mt-2 flex items-center justify-between text-[13px]">
          <span>Collected · 312</span>
          <span className="font-medium">USD 46,980.00</span>
        </div>
        <div className="mt-2 flex items-center justify-between text-[13px]">
          <span>Retry on Wed, 3 Feb · 8</span>
          <span className="font-medium">USD 1,270.00</span>
        </div>
      </FeatureCard>
      <FeatureCard title="T-account · Merchant payouts" caption="The ledger view">
        <div className="grid grid-cols-2 border-t-2" style={{ borderColor: t.ink }}>
          <div className="border-r-2 pr-2.5 pt-2" style={{ borderColor: t.ink }}>
            <p className="m-0 text-[10px]" style={{ color: t.primary, fontFamily: t.fontMono, letterSpacing: "0.1em" }}>DT</p>
            {[
              ["Payout · Harbour Lane", "12,400.00"],
              ["Payout · Kestrel Dental", "8,600.00"],
              ["Payout · Bluegum", "5,150.00"],
            ].map(([label, amount]) => (
              <div key={label} className="mt-1.5 flex justify-between gap-2 text-[11px]">
                <span style={{ color: t.inkSoft }}>{label}</span>
                <span className="font-medium">{amount}</span>
              </div>
            ))}
          </div>
          <div className="pl-2.5 pt-2">
            <p className="m-0 text-[10px]" style={{ color: t.primary, fontFamily: t.fontMono, letterSpacing: "0.1em" }}>CT</p>
            {[
              ["Settlement · 1 Feb", "17,550.00"],
              ["Settlement · 2 Feb", "8,600.00"],
            ].map(([label, amount]) => (
              <div key={label} className="mt-1.5 flex justify-between gap-2 text-[11px]">
                <span style={{ color: t.inkSoft }}>{label}</span>
                <span className="font-medium">{amount}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-2 grid grid-cols-2 border-t pt-2 text-[11px] font-semibold" style={{ borderColor: t.lineStrong }}>
          <div className="flex justify-between pr-3"><span>Total</span><span>26,150.00</span></div>
          <div className="flex justify-between pl-3"><span>Total</span><span>26,150.00</span></div>
        </div>
        <p className="mt-2 mb-0 rounded-md px-2.5 py-1.5 text-[12px] font-medium" style={{ background: t.lavender, color: t.primary }}>
          Balanced · closing balance 0.00
        </p>
      </FeatureCard>
    </ProductScreens>
  );
}

export function MerchantPortalScreens() {
  const customers = [
    ["Emma Clarke", "Gold", "USD 65.00", true],
    ["Daniel Osei", "Standard", "USD 40.00", false],
    ["Priya Nair", "Gold", "USD 65.00", true],
    ["Lucas Moreau", "Family", "USD 120.00", false],
    ["Amara Diallo", "Standard", "USD 40.00", false],
  ] as const;

  return (
    <ProductScreens>
      <FeatureCard title="Harbour Lane Gym · Customers" caption="Customers and plans">
        <div className="grid grid-cols-[1.2fr_1fr_auto] border-t py-1.5 text-[9px]" style={{ borderColor: t.line, color: t.inkSoft, fontFamily: t.fontMono, letterSpacing: "0.1em" }}>
          <span>CUSTOMER</span><span>PLAN</span><span className="text-right">PER MONTH</span>
        </div>
        {customers.map(([name, plan, amount, gold]) => (
          <div key={name} className="grid grid-cols-[1.2fr_1fr_auto] items-center border-t py-1.5 text-[13px]" style={{ borderColor: t.line }}>
            <span>{name}</span>
            <span
              className="w-fit rounded-full px-2 py-0.5 text-[11px] font-medium"
              style={{
                background: plan === "Family" ? t.ink : gold ? t.lavender : t.surfaceAlt,
                color: plan === "Family" ? t.inkOnDeep : gold ? t.primary : t.ink,
              }}
            >
              {plan}
            </span>
            <span className="text-right font-medium">{amount}</span>
          </div>
        ))}
      </FeatureCard>
      <FeatureCard title="Collections · February 2027" caption="Collections">
        {[
          ["Emma Clarke", "1 Feb", "USD 65.00", "Collected", "active"],
          ["Daniel Osei", "1 Feb", "USD 40.00", "Collected", "active"],
          ["Priya Nair", "1 Feb", "USD 65.00", "Retry 3 Feb", "review"],
          ["Lucas Moreau", "1 Feb", "USD 120.00", "Collected", "active"],
          ["Amara Diallo", "15 Feb", "USD 40.00", "Scheduled", "lavender"],
        ].map(([name, date, amount, status, tone]) => (
          <div key={name} className="grid grid-cols-[1fr_auto] items-center gap-2 border-t py-1.5 text-[13px] sm:grid-cols-[1.1fr_52px_84px_auto]" style={{ borderColor: t.line }}>
            <span>{name}</span>
            <span className="hidden text-[12px] sm:block" style={{ color: t.inkSoft }}>{date}</span>
            <span className="hidden font-medium sm:block">{amount}</span>
            <span
              className="justify-self-end rounded-full px-2 py-0.5 text-[11px] font-medium"
              style={{
                background: tone === "review" ? t.reviewBg : tone === "lavender" ? t.lavender : t.activeBg,
                color: tone === "review" ? t.reviewInk : tone === "lavender" ? t.primary : t.activeInk,
              }}
            >
              {status}
            </span>
          </div>
        ))}
        <div className="mt-2 flex justify-between border-t pt-2 text-[12px] font-semibold" style={{ borderColor: t.lineStrong }}>
          <span>Collected so far</span>
          <span>USD 225.00</span>
        </div>
      </FeatureCard>
      <FeatureCard title="Payouts and reports" caption="Payouts and reports">
        <div className="flex items-center justify-between rounded-lg px-3.5 py-3" style={{ background: t.ink }}>
          <div>
            <p className="m-0 text-[9px]" style={{ color: t.lilac, fontFamily: t.fontMono, letterSpacing: "0.1em" }}>NEXT PAYOUT · FRI, 5 FEB 2027</p>
            <p className="mt-1 mb-0 text-[18px] font-medium" style={{ color: t.inkOnDeep }}>USD 3,840.00</p>
          </div>
        </div>
        <p className="mt-3 mb-1.5 text-[9px]" style={{ color: t.inkSoft, fontFamily: t.fontMono, letterSpacing: "0.1em" }}>COLLECTED PER MONTH</p>
        <div className="flex h-[92px] items-end gap-3">
          {[42, 48, 46, 56, 62, 70].map((height, index) => (
            <span
              key={height}
              className="flex-1 rounded"
              style={{ height, background: index === 5 ? t.primary : index === 4 ? t.lilac : t.lavender }}
            />
          ))}
        </div>
        <div className="mt-1.5 flex justify-between text-[10px]" style={{ color: t.inkSoft }}>
          {["Aug", "Sep", "Oct", "Nov", "Dec", "Jan"].map((month, index) => (
            <span key={month} className={index === 5 ? "font-semibold" : ""} style={index === 5 ? { color: t.ink } : undefined}>{month}</span>
          ))}
        </div>
      </FeatureCard>
    </ProductScreens>
  );
}

export function ApiRequestVisual() {
  return (
    <figure className="m-0 flex flex-col gap-3" aria-label="Illustration of a sample Recurv API mandate request">
      <div className="overflow-hidden rounded-xl" style={{ background: t.surfaceDeep, boxShadow: "0px 24px 48px -24px rgba(15,14,20,0.4)" }}>
        <div className="flex flex-wrap gap-5 border-b px-5 py-3.5" style={{ borderColor: "rgba(246,245,240,0.1)" }}>
          <p className="m-0 text-[11px]" style={{ color: t.inkOnDeep, fontFamily: t.fontMono, letterSpacing: "0.08em" }}>POST /v1/mandates</p>
          <p className="m-0 text-[11px]" style={{ color: "rgba(246,245,240,0.45)", fontFamily: t.fontMono, letterSpacing: "0.08em" }}>WEBHOOK · payment.succeeded</p>
        </div>
        <pre className="m-0 overflow-x-auto p-5 text-[13px] leading-[22px]" style={{ color: "rgba(246,245,240,0.8)", fontFamily: t.fontMono }}>
          <span style={{ color: t.lilac }}>curl</span> https://api.bankabc.example/v1/mandates \{"\n"}
          {"  "}-H <span style={{ color: "#9FD8B8" }}>&quot;Authorization: Bearer sk_test_…&quot;</span> \{"\n"}
          {"  "}-d customer=<span style={{ color: "#9FD8B8" }}>&quot;cus_2041&quot;</span> \{"\n"}
          {"  "}-d plan=<span style={{ color: "#9FD8B8" }}>&quot;monthly-membership&quot;</span>{"\n\n"}
          <span style={{ color: "rgba(246,245,240,0.45)" }}># 201 Created</span>{"\n"}
          {"{\n"}
          {"  "}<span style={{ color: t.lilac }}>&quot;id&quot;</span>: <span style={{ color: "#9FD8B8" }}>&quot;man_8Kd2&quot;</span>,{"\n"}
          {"  "}<span style={{ color: t.lilac }}>&quot;status&quot;</span>: <span style={{ color: "#9FD8B8" }}>&quot;awaiting_signature&quot;</span>,{"\n"}
          {"  "}<span style={{ color: t.lilac }}>&quot;sign_up_link&quot;</span>: <span style={{ color: "#9FD8B8" }}>&quot;https://pay.bankabc.example/…&quot;</span>{"\n"}
          {"}"}
        </pre>
      </div>
      <Caption>ILLUSTRATIVE REQUEST · NOT THE FULL API REFERENCE</Caption>
    </figure>
  );
}

export function ConsumerHeroVisual() {
  return (
    <figure className="m-0 flex flex-col items-center gap-3" aria-label="Illustration of consumer sign-up and mandate approval with a one-time PIN, with sample data">
      <div className="grid w-full grid-cols-1 items-end gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-3 rounded-[18px] p-[18px]" style={{ background: t.surfaceAlt, boxShadow: "0px 12px 32px rgba(15,14,20,0.08)" }}>
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-semibold text-white" style={{ background: t.primary }}>HL</span>
            <div>
              <p className="m-0 text-[14px] font-medium">Harbour Lane Gym</p>
              <p className="m-0 text-[11px]" style={{ color: t.inkSoft }}>WhatsApp · business messages</p>
            </div>
          </div>
          <div className="rounded-xl rounded-tl-[3px] bg-white p-3">
            <p className="m-0 text-[13px] leading-[19px]">Hi Emma, welcome to Harbour Lane Gym. Please complete your Gold membership sign-up.</p>
            <p className="mt-2.5 mb-0 rounded-lg border px-2.5 py-2 text-[12px] font-medium" style={{ borderColor: t.line, color: t.primary }}>Open your sign-up page</p>
            <p className="mt-2 mb-0 text-right text-[10px]" style={{ color: t.inkSoft }}>09:14</p>
          </div>
          <div className="rounded-xl rounded-tl-[3px] bg-white p-3">
            <p className="m-0 text-[13px] leading-[19px]">Reminder: your membership payment of USD 65.00 is due on 1 March. Your invoice is attached.</p>
            <p className="mt-2 mb-0 rounded-md px-2.5 py-1.5 text-[11px]" style={{ background: t.surfaceAlt, fontFamily: t.fontMono }}>INV-0312.pdf</p>
            <p className="mt-2 mb-0 text-right text-[10px]" style={{ color: t.inkSoft }}>08:00</p>
          </div>
        </div>
        <div className="overflow-hidden rounded-[18px] border bg-white" style={{ borderColor: t.line, boxShadow: "0px 12px 32px rgba(15,14,20,0.12)" }}>
          <div className="flex items-center justify-between border-b px-4 py-3" style={{ borderColor: t.line }}>
            <div className="flex items-center gap-2">
              <span className="flex h-[22px] w-[22px] items-center justify-center rounded-md text-[9px] font-semibold text-white" style={{ background: t.primary }}>HL</span>
              <p className="m-0 text-[13px] font-medium">Harbour Lane Gym</p>
            </div>
            <p className="m-0 text-[9px]" style={{ color: t.primary, fontFamily: t.fontMono, letterSpacing: "0.08em" }}>STEP 2 OF 2</p>
          </div>
          <div className="flex flex-col gap-2.5 p-4">
            <p className="m-0 text-[17px] font-medium">Approve your mandate</p>
            <div className="rounded-[10px] px-3 py-2.5" style={{ background: t.surfaceAlt }}>
              <div className="flex justify-between text-[12px]"><span style={{ color: t.inkSoft }}>Gold membership</span><span className="font-semibold">USD 65.00 monthly</span></div>
              <div className="mt-1 flex justify-between text-[12px]"><span style={{ color: t.inkSoft }}>First payment</span><span className="font-semibold">1 Mar 2027</span></div>
            </div>
            <p className="m-0 text-[11px]" style={{ color: t.inkSoft }}>Enter the one-time PIN we sent to your phone</p>
            <div className="flex gap-1.5">
              {["4", "7", "1", "9", "2", "6"].map((digit, index) => (
                <span
                  key={digit}
                  className="flex h-[42px] w-[38px] items-center justify-center rounded-[9px] border text-[17px] font-semibold"
                  style={{ borderColor: index === 5 ? t.primary : t.lineStrong, borderWidth: index === 5 ? 1.5 : 1 }}
                >
                  {digit}
                </span>
              ))}
            </div>
            <p className="m-0 rounded-full py-2.5 text-center text-[13px] font-medium text-white" style={{ background: t.primary }}>Approve mandate</p>
          </div>
        </div>
      </div>
      <Caption>SAMPLE MERCHANT · ILLUSTRATIVE DATA</Caption>
    </figure>
  );
}

function MiniChrome({ step }: { step?: string }) {
  return (
    <div className="flex items-center justify-between border-b px-3 py-2" style={{ borderColor: t.line }}>
      <div className="flex items-center gap-1.5">
        <span className="flex h-4 w-4 items-center justify-center rounded-[5px] text-[7px] font-semibold text-white" style={{ background: t.primary }}>
          HL
        </span>
        <p className="m-0 text-[10px] font-medium">Harbour Lane Gym</p>
      </div>
      {step ? (
        <p className="m-0 text-[7px]" style={{ color: t.primary, fontFamily: t.fontMono, letterSpacing: "0.08em" }}>
          {step}
        </p>
      ) : null}
    </div>
  );
}

export function ConsumerScreens() {
  return (
    <ProductScreens columns={4}>
      <FeatureCard caption="1. The link arrives">
        <div
          className="mx-auto mt-1 flex w-full max-w-[230px] flex-col gap-2.5 rounded-[14px] p-3.5"
          style={{ background: t.surfaceAlt, boxShadow: "0px 8px 24px rgba(15,14,20,0.08)" }}
        >
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full text-[9px] font-semibold text-white" style={{ background: t.primary }}>
              HL
            </span>
            <div>
              <p className="m-0 text-[11px] font-medium">Harbour Lane Gym</p>
              <p className="m-0 text-[9px]" style={{ color: t.inkSoft }}>WhatsApp · 09:14</p>
            </div>
          </div>
          <div className="rounded-[10px] rounded-tl-[2px] bg-white p-2.5">
            <p className="m-0 text-[10px] leading-[14px]">Hi Emma, welcome to Harbour Lane Gym. Please complete your Gold membership sign-up.</p>
            <div className="mt-2 flex items-center gap-2 rounded-lg border px-2 py-2" style={{ borderColor: t.line }}>
              <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" fill="none" stroke="#4F33D9" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <p className="m-0 text-[10px] font-medium" style={{ color: t.primary }}>Open your sign-up page</p>
            </div>
          </div>
        </div>
      </FeatureCard>
      <FeatureCard caption="2. The consumer fills in their details">
        <div
          className="mx-auto mt-1 w-full max-w-[230px] overflow-hidden rounded-[14px] border bg-white"
          style={{ borderColor: t.line, boxShadow: "0px 8px 24px rgba(15,14,20,0.08)" }}
        >
          <MiniChrome step="STEP 1 OF 2" />
          <div className="flex flex-col gap-1.5 px-3 py-2.5">
            <p className="m-0 text-[13px] font-medium">Your details</p>
            {[
              ["Full name", "Emma Clarke", false],
              ["Mobile number", "•••• ••• 482", false],
              ["Account to pay from", "•••• 4821", true],
            ].map(([label, value, active]) => (
              <div
                key={String(label)}
                className="rounded-lg px-2 py-1"
                style={{ background: t.surfaceAlt, border: active ? `1px solid ${t.primary}` : undefined }}
              >
                <p className="m-0 text-[7px]" style={{ color: t.inkSoft }}>{label}</p>
                <p className="m-0 text-[10px]">{value}</p>
              </div>
            ))}
            <p className="mt-1 mb-0 rounded-full py-1.5 text-center text-[10px] font-medium text-white" style={{ background: t.ink }}>Continue</p>
          </div>
        </div>
      </FeatureCard>
      <FeatureCard caption="3. They approve the mandate with a one-time PIN">
        <div
          className="mx-auto mt-1 w-full max-w-[230px] overflow-hidden rounded-[14px] border bg-white"
          style={{ borderColor: t.line, boxShadow: "0px 8px 24px rgba(15,14,20,0.08)" }}
        >
          <MiniChrome step="STEP 2 OF 2" />
          <div className="flex flex-col gap-2 p-3">
            <p className="m-0 text-[13px] font-medium">Approve your mandate</p>
            <div className="rounded-lg px-2 py-1.5" style={{ background: t.surfaceAlt }}>
              <div className="flex justify-between text-[8px]">
                <span style={{ color: t.inkSoft }}>Amount</span>
                <span className="text-[9px] font-semibold">USD 65.00 monthly</span>
              </div>
              <div className="mt-1 flex justify-between text-[8px]">
                <span style={{ color: t.inkSoft }}>First payment</span>
                <span className="text-[9px] font-semibold">1 Mar 2027</span>
              </div>
            </div>
            <p className="m-0 text-[8px]" style={{ color: t.inkSoft }}>Enter the one-time PIN we sent to •••• ••• 482</p>
            <div className="flex gap-1">
              {["4", "7", "1", "9", "2", "6"].map((digit, index) => (
                <span
                  key={digit}
                  className="flex h-[30px] flex-1 items-center justify-center rounded-[7px] border text-[13px] font-semibold"
                  style={{ borderColor: index === 5 ? t.primary : t.lineStrong, borderWidth: index === 5 ? 1.5 : 1 }}
                >
                  {digit}
                </span>
              ))}
            </div>
            <p className="m-0 rounded-full py-1.5 text-center text-[10px] font-medium text-white" style={{ background: t.primary }}>Approve mandate</p>
          </div>
        </div>
      </FeatureCard>
      <FeatureCard caption="4. They get a confirmation">
        <div
          className="mx-auto mt-1 w-full max-w-[230px] overflow-hidden rounded-[14px] border bg-white"
          style={{ borderColor: t.line, boxShadow: "0px 8px 24px rgba(15,14,20,0.08)" }}
        >
          <MiniChrome />
          <div className="flex flex-col items-center gap-1.5 px-3 pt-4 pb-3.5 text-center">
            <span className="flex h-9 w-9 items-center justify-center rounded-full" style={{ background: t.primary }}>
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <p className="m-0 text-[13px] font-medium">You&apos;re signed up, Emma</p>
            <p className="m-0 text-[9px]" style={{ color: t.inkSoft }}>Your Gold membership mandate is approved.</p>
            <div className="w-full rounded-lg px-2 py-1.5" style={{ background: t.surfaceAlt }}>
              <div className="flex justify-between text-[8px]">
                <span style={{ color: t.inkSoft }}>First payment</span>
                <span className="text-[9px] font-semibold">1 Mar 2027</span>
              </div>
              <div className="mt-1 flex justify-between text-[8px]">
                <span style={{ color: t.inkSoft }}>Amount</span>
                <span className="text-[9px] font-semibold">USD 65.00</span>
              </div>
            </div>
            <p className="m-0 text-[8px]" style={{ color: t.inkSoft }}>We also sent this to your email.</p>
          </div>
        </div>
      </FeatureCard>
    </ProductScreens>
  );
}

export function DeploymentVisual() {
  return (
    <div className="rounded-xl border bg-white p-7" style={{ borderColor: t.line, boxShadow: "0px 24px 48px -24px rgba(15,14,20,0.2)" }}>
      <p className="m-0 text-[11px]" style={{ color: t.inkSoft, fontFamily: t.fontMono, letterSpacing: "0.1364em" }}>
        YOUR ENVIRONMENT · YOU CHOOSE
      </p>
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <article className="flex flex-col gap-2.5 rounded-[10px] border-[1.5px] p-5" style={{ borderColor: t.primary }}>
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9Z" fill="none" stroke="#4F33D9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p className="m-0 text-[18px] font-medium" style={{ letterSpacing: "-0.02em" }}>Your preferred cloud</p>
        </article>
        <article className="flex flex-col gap-2.5 rounded-[10px] border p-5" style={{ borderColor: "rgba(15,14,20,0.15)" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <rect width="20" height="8" x="2" y="2" rx="2" fill="none" stroke="#4F33D9" strokeWidth="2" />
            <rect width="20" height="8" x="2" y="14" rx="2" fill="none" stroke="#4F33D9" strokeWidth="2" />
            <path d="M6 6h.01M6 18h.01" fill="none" stroke="#4F33D9" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <p className="m-0 text-[18px] font-medium" style={{ letterSpacing: "-0.02em" }}>Your own data centre</p>
        </article>
      </div>
      <div className="mt-5 flex flex-col gap-2 border-t pt-4 text-[14px] font-medium sm:flex-row sm:justify-between" style={{ borderColor: t.line }}>
        <p className="m-0">Branded as your own product</p>
        <p className="m-0">New version every quarter</p>
      </div>
    </div>
  );
}
