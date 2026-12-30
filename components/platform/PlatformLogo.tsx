import Image from "next/image";
import { SITE_LOGO } from "@/lib/site";

export function PlatformLogo({ className = "" }: { className?: string }) {
  return (
    <Image
      src={SITE_LOGO}
      alt="Recurv"
      width={160}
      height={48}
      className={className}
      priority
    />
  );
}
