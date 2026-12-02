/** Used when Strapi is unavailable or Site settings has no published booking link. */
export const BOOK_DEMO_URL = "https://freebusy.io/clickmod-Recurv-Demo/demo";

/** Site settings value when present, otherwise the fallback booking link. */
export function resolveBookDemoUrl(value?: string | null): string {
  const trimmed = value?.trim();
  return trimmed || BOOK_DEMO_URL;
}

/** Recurv app registration. */
export const SIGN_UP_URL = "https://app.recurv.tech/register";

/** Recurv app dashboard — shown when a shared session cookie is present. */
export const DASHBOARD_URL = "https://app.recurv.tech/dashboard";
export const DASHBOARD_LABEL = "Dashboard";

/** Guided product demo on this site. */
export const VIEW_DEMO_PATH = "/demo";

/** Pipedrive lead form embedded on /demo until the visitor has access. */
export const VIEW_DEMO_FORM_URL =
  "https://webforms.pipedrive.com/f/6iJLX5BQuOpLggLxh3WwXz92NBQY7EOuapGUNk6cfRzMb8hBEHcDCPx0z7VAOJiCm7";

export const VIEW_DEMO_LABEL = "View online demo";
export const BOOK_DEMO_LABEL = "Book a Live Demo";
export const SPEAK_TO_SALES_LABEL = "Speak to sales";
export const SIGN_UP_LABEL = "Sign up";

export const SPEAK_TO_SALES_HREF = "/contactus";
