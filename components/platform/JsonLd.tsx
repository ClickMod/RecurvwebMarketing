import { jsonLdScript, platformJsonLd, type PlatformSeoPage } from "@/lib/platform/seo";

export function PlatformJsonLd({
  page,
  faqs,
}: {
  page: PlatformSeoPage;
  faqs?: { q: string; a: string }[];
}) {
  const data = platformJsonLd(page, faqs);
  if (data.length === 0) return null;
  return (
    <>
      {data.map((block) => (
        <script
          key={`${String(block["@type"])}-${String(block.name ?? block.url ?? "")}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(block) }}
        />
      ))}
    </>
  );
}
