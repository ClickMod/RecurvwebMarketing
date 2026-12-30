import { ReactNode } from "react";

export function PlatformContainer({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1440px] px-4 md:px-8 lg:px-14 ${className}`}>
      {children}
    </div>
  );
}
