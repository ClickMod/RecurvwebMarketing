"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PlatformButton } from "@/components/platform/PlatformButton";
import { PlatformContainer } from "@/components/platform/PlatformContainer";
import { PlatformLogo } from "@/components/platform/PlatformLogo";
import { theme as t } from "@/components/theme";

const PLATFORM_LINKS = [
  { href: "/platform", label: "Platform overview" },
  { href: "/platform/back-office", label: "Back office and accounting" },
  { href: "/platform/merchant-portal", label: "Merchant portal" },
  { href: "/platform/consumer-channels", label: "Consumer sign-up and channels" },
  { href: "/platform/api", label: "API and MCP" },
  { href: "/platform/deployment", label: "Deployment and support" },
];

const SOLUTION_LINKS = [
  { href: "/solutions/banks", label: "Banks" },
  { href: "/solutions/payment-processors", label: "Payment processors" },
  { href: "/solutions/mobile-money-operators", label: "Mobile money operators" },
];

export function PlatformHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"platform" | "solutions" | null>(null);
  const [mobilePlatformOpen, setMobilePlatformOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className="sticky top-0 z-[100] pt-[env(safe-area-inset-top)] backdrop-blur-[8px]"
      style={{ background: t.headerFill, borderBottom: `1px solid ${t.line}` }}
    >
      <PlatformContainer className="flex items-center justify-between gap-4 py-4 lg:py-[22px]">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Recurv home">
          <PlatformLogo className="h-auto w-[120px] sm:w-[160px]" />
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Platform">
          <div className="flex items-center gap-7" ref={dropdownRef}>
            <NavMenu
              label="Platform"
              open={openMenu === "platform"}
              onToggle={() => setOpenMenu((value) => (value === "platform" ? null : "platform"))}
              onClose={() => setOpenMenu(null)}
              links={PLATFORM_LINKS}
            />
            <NavMenu
              label="Solutions"
              open={openMenu === "solutions"}
              onToggle={() => setOpenMenu((value) => (value === "solutions" ? null : "solutions"))}
              onClose={() => setOpenMenu(null)}
              links={SOLUTION_LINKS}
            />
          </div>
          <Link
            href="/about"
            className="inline-flex items-center cursor-pointer transition-[color,opacity] duration-[140ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-70"
            style={{ fontSize: 14, fontWeight: 450, color: t.ink, textDecoration: "none" }}
          >
            About
          </Link>
        </nav>

        <div className="hidden items-center gap-3.5 md:flex">
          <PlatformButton href="/platform-overview" variant="secondary" size="sm">
            Download overview
          </PlatformButton>
          <PlatformButton href="/book-a-demo" size="sm">
            Book a demo
          </PlatformButton>
        </div>

        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center md:hidden"
          aria-expanded={menuOpen}
          aria-controls="platform-mobile-nav"
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true" className="flex flex-col gap-1.5">
            <span className="block h-0.5 w-5" style={{ background: t.ink }} />
            <span className="block h-0.5 w-5" style={{ background: t.ink }} />
            <span className="block h-0.5 w-5" style={{ background: t.ink }} />
          </span>
        </button>
      </PlatformContainer>

      {menuOpen ? (
        <div id="platform-mobile-nav" className="md:hidden" style={{ borderTop: `1px solid ${t.line}` }}>
          <PlatformContainer className="flex flex-col gap-1 pb-6">
            <MobileGroup
              title="Platform"
              open={mobilePlatformOpen}
              onToggle={() => setMobilePlatformOpen((value) => !value)}
              links={PLATFORM_LINKS}
              onNavigate={() => {
                setMenuOpen(false);
                setMobilePlatformOpen(false);
              }}
            />
            <MobileGroup
              title="Solutions"
              open={mobileSolutionsOpen}
              onToggle={() => setMobileSolutionsOpen((value) => !value)}
              links={SOLUTION_LINKS}
              onNavigate={() => {
                setMenuOpen(false);
                setMobileSolutionsOpen(false);
              }}
            />
            <Link
              href="/about"
              onClick={() => setMenuOpen(false)}
              className="py-3"
              style={{ color: t.ink, textDecoration: "none", borderBottom: `1px solid ${t.line}` }}
            >
              <span className="flex" style={{ fontSize: 16, fontWeight: 450 }}>
                About
              </span>
            </Link>
            <Link
              href="/platform-overview"
              onClick={() => setMenuOpen(false)}
              className="py-3 transition-opacity duration-[140ms] hover:opacity-70"
              style={{ color: t.ink, textDecoration: "none", borderBottom: `1px solid ${t.line}` }}
            >
              <span className="flex" style={{ fontSize: 16, fontWeight: 450 }}>
                Download overview
              </span>
            </Link>
            <div className="mt-4" onClick={() => setMenuOpen(false)}>
              <PlatformButton href="/book-a-demo" className="w-full">
                Book a demo
              </PlatformButton>
            </div>
          </PlatformContainer>
        </div>
      ) : null}
    </header>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      aria-hidden="true"
      style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 140ms" }}
    >
      <path d="M2 4l3 3 3-3" stroke={t.inkSoft} strokeWidth="1.5" fill="none" />
    </svg>
  );
}

function NavMenu({
  label,
  open,
  onToggle,
  onClose,
  links,
}: {
  label: string;
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  links: { href: string; label: string }[];
}) {
  return (
    <div className="relative">
      <button
        type="button"
        className="inline-flex items-center gap-1 cursor-pointer transition-[color,opacity] duration-[140ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-70 bg-transparent border-0 p-0"
        style={{ fontSize: 14, fontWeight: 450, color: t.ink, fontFamily: "inherit" }}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={onToggle}
      >
        {label}
        <Chevron open={open} />
      </button>
      {open ? (
        <div
          className="absolute left-0 top-full z-20 mt-2 w-max overflow-hidden rounded-xl"
          style={{
            background: "#fff",
            border: `1px solid ${t.line}`,
            boxShadow: "0 8px 32px rgba(0,0,0,0.10)",
          }}
        >
          <div className="py-1.5">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block whitespace-nowrap px-4 py-2.5 transition-colors duration-100 hover:bg-[rgba(79,51,217,0.06)]"
                style={{ textDecoration: "none", color: t.ink }}
                onClick={onClose}
              >
                <span style={{ fontSize: 13.5, fontWeight: 450 }}>{link.label}</span>
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function MobileGroup({
  title,
  open,
  onToggle,
  links,
  onNavigate,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  links: { href: string; label: string }[];
  onNavigate: () => void;
}) {
  return (
    <div style={{ borderBottom: `1px solid ${t.line}` }}>
      <button
        type="button"
        className="flex w-full items-center justify-between bg-transparent p-0 py-3"
        style={{ fontSize: 16, fontWeight: 450, color: t.ink, fontFamily: "inherit", cursor: "pointer", border: 0 }}
        aria-expanded={open}
        onClick={onToggle}
      >
        {title}
        <Chevron open={open} />
      </button>
      {open ? (
        <div className="flex flex-col gap-0.5 pb-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block py-2 pl-3 transition-opacity hover:opacity-70"
              style={{ textDecoration: "none", color: t.ink }}
              onClick={onNavigate}
            >
              <span style={{ fontSize: 15, fontWeight: 400 }}>{link.label}</span>
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
