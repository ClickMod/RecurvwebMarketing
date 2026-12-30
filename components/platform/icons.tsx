import { ReactNode } from "react";

function Icon({
  children,
  size = 24,
}: {
  children: ReactNode;
  size?: number;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className="shrink-0"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

const stroke = {
  fill: "none",
  stroke: "#4F33D9",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function TrendIcon({ size = 24 }: { size?: number }) {
  return (
    <Icon size={size}>
      <path d="M16 7h6v6" {...stroke} />
      <path d="m22 7-8.5 8.5-5-5L2 17" {...stroke} />
    </Icon>
  );
}

export function HeartIcon({ size = 24 }: { size?: number }) {
  return (
    <Icon size={size}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" {...stroke} />
    </Icon>
  );
}

export function ShopIcon({ size = 24 }: { size?: number }) {
  return (
    <Icon size={size}>
      <path d="M16 10a4 4 0 0 1-8 0" {...stroke} />
      <path d="M3.103 6.034h17.794" {...stroke} />
      <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" {...stroke} />
    </Icon>
  );
}

export function BankIcon({ size = 24 }: { size?: number }) {
  return (
    <Icon size={size}>
      <path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l8 5H4z" {...stroke} />
    </Icon>
  );
}

export function CardIcon({ size = 24 }: { size?: number }) {
  return (
    <Icon size={size}>
      <rect width="20" height="14" x="2" y="5" rx="2" {...stroke} />
      <path d="M2 10h20M6 15h2" {...stroke} />
    </Icon>
  );
}

export function PhoneIcon({ size = 24 }: { size?: number }) {
  return (
    <Icon size={size}>
      <rect width="14" height="20" x="5" y="2" rx="2" {...stroke} />
      <path d="M12 18h.01" {...stroke} />
    </Icon>
  );
}

export function LayoutIcon({ size = 20 }: { size?: number }) {
  return (
    <Icon size={size}>
      <rect width="18" height="18" x="3" y="3" rx="2" {...stroke} />
      <path d="M3 9h18M9 21V9" {...stroke} />
    </Icon>
  );
}

export function BuildingIcon({ size = 20 }: { size?: number }) {
  return (
    <Icon size={size}>
      <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" {...stroke} />
    </Icon>
  );
}

export function ChatIcon({ size = 20 }: { size?: number }) {
  return (
    <Icon size={size}>
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" {...stroke} />
    </Icon>
  );
}

export function CodeIcon({ size = 20 }: { size?: number }) {
  return (
    <Icon size={size}>
      <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" {...stroke} />
    </Icon>
  );
}

export function FileIcon({ size = 20 }: { size?: number }) {
  return (
    <Icon size={size}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8" {...stroke} />
    </Icon>
  );
}

export function CalendarCheckIcon({ size = 20 }: { size?: number }) {
  return (
    <Icon size={size}>
      <rect width="18" height="18" x="3" y="4" rx="2" {...stroke} />
      <path d="M16 2v4M8 2v4M3 10h18M10 16l2 2 4-4" {...stroke} />
    </Icon>
  );
}

export function LifeBuoyIcon({ size = 20 }: { size?: number }) {
  return (
    <Icon size={size}>
      <circle cx="12" cy="12" r="10" {...stroke} />
      <circle cx="12" cy="12" r="4" {...stroke} />
      <path d="m4.9 4.9 4.3 4.3M14.8 14.8l4.3 4.3M14.8 9.2l4.3-4.3M4.9 19.1l4.3-4.3" {...stroke} />
    </Icon>
  );
}

export function RefreshIcon({ size = 20 }: { size?: number }) {
  return (
    <Icon size={size}>
      <path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5" {...stroke} />
    </Icon>
  );
}

export function CheckIcon({ size = 18 }: { size?: number }) {
  return (
    <Icon size={size}>
      <path d="M20 6 9 17l-5-5" {...stroke} />
    </Icon>
  );
}

export const BENEFIT_ICONS = [TrendIcon, HeartIcon, ShopIcon] as const;
