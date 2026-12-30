import Link from "next/link";
import { ReactNode } from "react";
import { theme as t } from "@/components/theme";

export const platformCtaMotion =
  "cursor-pointer transition-[background-color,border-color,color,transform,opacity] duration-[140ms] ease-[cubic-bezier(0.22,1,0.36,1)]";

export const platformButtonVariants = {
  primary:
    "border border-[var(--ink)] bg-[var(--ink)] text-[var(--surface)] hover:border-[var(--primary)] hover:bg-[var(--primary)] hover:-translate-y-px active:translate-y-0",
  secondary:
    "border border-[var(--line-strong)] bg-transparent text-[var(--ink)] hover:border-[var(--primary)] hover:-translate-y-px active:translate-y-0",
  onDark:
    "border border-[var(--ink-on-deep)] bg-[var(--ink-on-deep)] text-[var(--ink)] hover:border-[var(--primary)] hover:bg-[var(--primary)] hover:text-[var(--on-primary)] hover:-translate-y-px active:translate-y-0",
  onDarkOutline:
    "border border-[rgba(246,245,240,0.25)] bg-transparent text-[var(--ink-on-deep)] hover:border-[var(--primary)] hover:-translate-y-px active:translate-y-0",
} as const;

const sizeClasses = {
  sm: "min-h-11 px-4 py-[9px] text-[13px]",
  compact: "min-h-11 px-5 py-3 text-[14px]",
  md: "min-h-11 px-5 py-3 text-[15px] sm:px-7 sm:py-4",
} as const;

export function PlatformButton({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof platformButtonVariants;
  size?: keyof typeof sizeClasses;
  className?: string;
  external?: boolean;
}) {
  const classes = `inline-flex items-center justify-center rounded-md font-medium no-underline ${platformCtaMotion} ${sizeClasses[size]} ${platformButtonVariants[variant]} ${className}`;
  const style = { letterSpacing: "-0.005em", fontFamily: t.fontBody };

  if (external) {
    return (
      <a href={href} className={classes} style={style} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} style={style}>
      {children}
    </Link>
  );
}
