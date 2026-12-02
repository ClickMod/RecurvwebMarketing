import { Button } from "@/components/Button";
import {
  BOOK_DEMO_LABEL,
  resolveBookDemoUrl,
  SPEAK_TO_SALES_HREF,
  SPEAK_TO_SALES_LABEL,
  VIEW_DEMO_LABEL,
  VIEW_DEMO_PATH,
} from "@/lib/site-cta";
import { getSiteSettings } from "@/lib/strapi";

interface SiteCtaTrioProps {
  /** Row on sm and up. Stack stays a single column at every width. */
  layout?: "row" | "stack";
  size?: "sm" | "md" | "lg";
}

export async function SiteCtaTrio({ layout = "row", size = "lg" }: SiteCtaTrioProps) {
  const settings = await getSiteSettings().catch(() => null);
  const bookDemoUrl = resolveBookDemoUrl(settings?.bookDemoUrl);
  const itemClass =
    layout === "stack" ? "w-full justify-center" : "w-full sm:w-auto justify-center";

  return (
    <div
      className={
        layout === "stack"
          ? "flex flex-col gap-3"
          : "flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
      }
    >
      <Button size={size} href={VIEW_DEMO_PATH} className={itemClass}>
        {VIEW_DEMO_LABEL}
      </Button>
      <Button size={size} variant="secondary" href={bookDemoUrl} className={itemClass}>
        {BOOK_DEMO_LABEL}
      </Button>
      <Button size={size} variant="ghost" href={SPEAK_TO_SALES_HREF} className={itemClass}>
        {SPEAK_TO_SALES_LABEL}
      </Button>
    </div>
  );
}
