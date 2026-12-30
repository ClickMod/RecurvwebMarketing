/** Hosts that serve the platform marketing site. */
export const PLATFORM_HOSTS = [
  "platform.recurv.tech",
  "www.platform.recurv.tech",
  "platform.localhost",
] as const;

export const PLATFORM_URL = "https://platform.recurv.tech";

export function hostnameFromHostHeader(host: string | null): string {
  if (!host) return "";
  return host.split(":")[0]?.toLowerCase() ?? "";
}

export function isPlatformHost(host: string | null): boolean {
  const hostname = hostnameFromHostHeader(host);
  if ((PLATFORM_HOSTS as readonly string[]).includes(hostname)) return true;
  const extra = process.env.PLATFORM_HOSTS?.split(",") ?? [];
  return extra
    .map((value) => hostnameFromHostHeader(value.trim()))
    .filter(Boolean)
    .includes(hostname);
}

export function isPlatformProductionHost(host: string | null): boolean {
  const hostname = hostnameFromHostHeader(host);
  return hostname === "platform.recurv.tech" || hostname === "www.platform.recurv.tech";
}

export function isPlatformStagingHost(host: string | null): boolean {
  return (
    process.env.NODE_ENV === "production" &&
    isPlatformHost(host) &&
    !isPlatformProductionHost(host)
  );
}
