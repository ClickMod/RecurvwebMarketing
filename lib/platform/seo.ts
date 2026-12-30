import type { Metadata } from "next";
import { DEFAULT_OG_IMAGE, SITE_LOGO } from "@/lib/site";
import { PLATFORM_URL } from "@/lib/platform/hosts";

export type PlatformSchema =
  | "organization-home"
  | "software"
  | "service-banks"
  | "service-processors"
  | "service-mmo"
  | "about"
  | "contact"
  | "webpage"
  | "none";

export interface PlatformSeoPage {
  path: string;
  title: string;
  description: string;
  schema: PlatformSchema;
  index: boolean;
  ogAlt: string;
  breadcrumbs?: { name: string; path: string }[];
}

const ORGANIZATION_ID = `${PLATFORM_URL}/#organization`;
const WEBSITE_ID = `${PLATFORM_URL}/#website`;
const CONTACT_EMAIL = "riaan@clickmod.co.za";
const OG_IMAGE_URL = `${PLATFORM_URL}${DEFAULT_OG_IMAGE}`;

/**
 * Titles and descriptions from recurv-platform-seo.md.
 * Update this map when a later SEO file arrives.
 */
export const PLATFORM_SEO: Record<string, PlatformSeoPage> = {
  home: {
    path: "/",
    title: "White Label Payment Platform for Recurring Payments | Recurv",
    description:
      "Recurv is a white label payment platform for banks, processors and mobile money operators. Add recurring payments under your brand. Book a demo.",
    schema: "organization-home",
    index: true,
    ogAlt: "Recurv white label payment platform for recurring payments",
  },
  platform: {
    path: "/platform",
    title: "White Label Payment Solution for Recurring Payments | Recurv",
    description:
      "Recurv is a white label payment solution for recurring payments: back office, accounting, merchant portal, consumer channels and API, on your systems.",
    schema: "software",
    index: true,
    ogAlt: "Recurv white label payment solution for recurring payments",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Platform", path: "/platform" },
    ],
  },
  backOffice: {
    path: "/platform/back-office",
    title: "Payment Reconciliation Software and Back Office | Recurv",
    description:
      "Run merchants, fees, settlement and payouts from one back office, with double-entry accounting that keeps every book balanced. Book a demo.",
    schema: "software",
    index: true,
    ogAlt: "Recurv payment reconciliation software and back office",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Platform", path: "/platform" },
      { name: "Back office and accounting", path: "/platform/back-office" },
    ],
  },
  merchantPortal: {
    path: "/platform/merchant-portal",
    title: "White Label Merchant Portal for Recurring Billing | Recurv",
    description:
      "Give every business customer its own recurring billing portal under your brand: plans, collections, branded invoices and payouts. Book a demo.",
    schema: "software",
    index: true,
    ogAlt: "Recurv white label merchant portal for recurring billing",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Platform", path: "/platform" },
      { name: "Merchant portal", path: "/platform/merchant-portal" },
    ],
  },
  consumerChannels: {
    path: "/platform/consumer-channels",
    title: "Digital Mandates and Direct Debit Sign-up Online | Recurv",
    description:
      "Consumers sign up online and approve their direct debit mandate with a one-time PIN, then get reminders by WhatsApp, SMS and email. Book a demo.",
    schema: "software",
    index: true,
    ogAlt: "Recurv digital mandates and direct debit sign-up online",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Platform", path: "/platform" },
      { name: "Consumer sign-up and channels", path: "/platform/consumer-channels" },
    ],
  },
  api: {
    path: "/platform/api",
    title: "Recurring Payments API and MCP for Merchants | Recurv",
    description:
      "Merchants connect their accounting, ERP and CRM through a full recurring payments API. An MCP layer comes with your installation. Book a demo.",
    schema: "software",
    index: true,
    ogAlt: "Recurv recurring payments API and MCP for merchants",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Platform", path: "/platform" },
      { name: "API and MCP", path: "/platform/api" },
    ],
  },
  deployment: {
    path: "/platform/deployment",
    title: "Deploy Recurv in Your Cloud or Data Centre | Recurv",
    description:
      "Recurv is installed in your preferred cloud or your own data centre, fully branded as your own product, then supported and upgraded. Book a demo.",
    schema: "software",
    index: true,
    ogAlt: "Deploy Recurv in your cloud or data centre",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Platform", path: "/platform" },
      { name: "Deployment and support", path: "/platform/deployment" },
    ],
  },
  banks: {
    path: "/solutions/banks",
    title: "White Label Recurring Payments for Banks | Recurv",
    description:
      "Offer recurring payments to your business banking customers under your own brand. New fee income, and customers who stay. Book a demo.",
    schema: "service-banks",
    index: true,
    ogAlt: "White label recurring payments for banks",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Solutions", path: "/solutions/banks" },
      { name: "For banks", path: "/solutions/banks" },
    ],
  },
  processors: {
    path: "/solutions/payment-processors",
    title: "White Label Recurring Billing for Processors | Recurv",
    description:
      "Give your merchants recurring billing, mandates and reconciliation under your brand. More value to sell, and merchants who stay. Book a demo.",
    schema: "service-processors",
    index: true,
    ogAlt: "White label recurring billing for payment processors",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Solutions", path: "/solutions/payment-processors" },
      { name: "For payment processors", path: "/solutions/payment-processors" },
    ],
  },
  mobileMoney: {
    path: "/solutions/mobile-money-operators",
    title: "Recurring Payments for Mobile Money Platforms | Recurv",
    description:
      "Add recurring collections to your mobile money platform, under your brand. Merchants who stay and more wallet activity. Book a demo.",
    schema: "service-mmo",
    index: true,
    ogAlt: "Recurring payments for mobile money platforms",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Solutions", path: "/solutions/mobile-money-operators" },
      { name: "For mobile money operators", path: "/solutions/mobile-money-operators" },
    ],
  },
  about: {
    path: "/about",
    title: "About Recurv: the Team Behind the Platform | Recurv",
    description:
      "Recurv is built and supported by Clickmod, a software engineering company with 12 engineers. Its founder has a banking background. Book a demo.",
    schema: "about",
    index: true,
    ogAlt: "About Recurv, the team behind the platform",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
    ],
  },
  overview: {
    path: "/platform-overview",
    title: "Download the Recurv Platform Overview | Recurv",
    description:
      "Get the Recurv platform overview to share with your team: what it does, how it fits your payment systems, and how it is deployed.",
    schema: "webpage",
    index: true,
    ogAlt: "Download the Recurv platform overview",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Platform overview", path: "/platform-overview" },
    ],
  },
  demo: {
    path: "/book-a-demo",
    title: "Book an Online Demo of the Recurv Platform | Recurv",
    description:
      "Book an online meeting and see the Recurv platform working: the back office, merchant portal, consumer sign-up and API.",
    schema: "contact",
    index: true,
    ogAlt: "Book an online demo of the Recurv platform",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Book a demo", path: "/book-a-demo" },
    ],
  },
  overviewThanks: {
    path: "/platform-overview/thank-you",
    title: "Your Recurv Platform Overview Is Ready | Recurv",
    description: "Your Recurv platform overview is ready.",
    schema: "none",
    index: false,
    ogAlt: "Your Recurv platform overview is ready",
  },
  demoThanks: {
    path: "/book-a-demo/thank-you",
    title: "Your Recurv Demo Is Booked | Recurv",
    description: "Your Recurv demo is booked.",
    schema: "none",
    index: false,
    ogAlt: "Your Recurv demo is booked",
  },
};

export const PLATFORM_INDEXABLE_PATHS = Object.values(PLATFORM_SEO)
  .filter((page) => page.index)
  .map((page) => page.path);

export function platformCanonical(path: string): string {
  return path === "/" ? PLATFORM_URL : `${PLATFORM_URL}${path}`;
}

export function platformTitleWithoutBrand(title: string): string {
  return title.replace(/\s\|\sRecurv$/, "");
}

export function platformMetadata(page: PlatformSeoPage): Metadata {
  const url = platformCanonical(page.path);
  const socialTitle = platformTitleWithoutBrand(page.title);
  const robots = page.index
    ? "index, follow, max-image-preview:large, max-snippet:-1"
    : "noindex, follow";

  return {
    metadataBase: new URL(PLATFORM_URL),
    title: { absolute: page.title },
    description: page.description,
    alternates: page.index ? { canonical: url } : undefined,
    robots,
    openGraph: {
      type: "website",
      siteName: "Recurv",
      locale: "en_GB",
      url,
      title: socialTitle,
      description: page.description,
      images: [
        {
          url: OG_IMAGE_URL,
          width: 1200,
          height: 630,
          alt: page.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: page.description,
      images: [OG_IMAGE_URL],
    },
  };
}

function organizationBlock(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: "Recurv",
    url: PLATFORM_URL,
    logo: `${PLATFORM_URL}${SITE_LOGO}`,
    description:
      "Recurv is a white label recurring payments platform for banks, payment processors and mobile money operators.",
    email: CONTACT_EMAIL,
    sameAs: ["https://recurv.tech"],
    parentOrganization: {
      "@type": "Organization",
      name: "Clickmod",
      url: "https://clickmod.co.za",
    },
    founder: {
      "@type": "Person",
      name: "Riaan Backer",
    },
  };
}

function websiteBlock(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "Recurv",
    url: PLATFORM_URL,
    publisher: { "@id": ORGANIZATION_ID },
    inLanguage: "en",
  };
}

function pageBlock(
  type: "ContactPage" | "AboutPage" | "WebPage",
  page: PlatformSeoPage,
): Record<string, unknown> {
  const block: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": type,
    name: platformTitleWithoutBrand(page.title),
    url: platformCanonical(page.path),
    isPartOf: { "@id": WEBSITE_ID },
  };
  if (type === "AboutPage") {
    block.mainEntity = { "@id": ORGANIZATION_ID };
  }
  return block;
}

export function platformJsonLd(
  page: PlatformSeoPage,
  faqs?: { q: string; a: string }[],
): Record<string, unknown>[] {
  const url = platformCanonical(page.path);
  const blocks: Record<string, unknown>[] = [];

  if (page.schema === "organization-home") {
    blocks.push(organizationBlock(), websiteBlock());
  }

  if (page.schema === "software") {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Recurv platform",
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
      url,
      description: page.description,
      publisher: { "@id": ORGANIZATION_ID },
    });
  }

  if (page.schema === "service-banks" || page.schema === "service-processors" || page.schema === "service-mmo") {
    const service =
      page.schema === "service-banks"
        ? {
            name: "White label recurring payments for banks",
            audienceType: "Banks",
          }
        : page.schema === "service-processors"
          ? {
              name: "White label recurring billing for payment processors",
              audienceType: "Payment processors",
            }
          : {
              name: "Recurring payments for mobile money platforms",
              audienceType: "Mobile money operators",
            };
    blocks.push({
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.name,
      serviceType: "White label recurring payments platform",
      description: page.description,
      provider: { "@id": ORGANIZATION_ID },
      areaServed: "Worldwide",
      audience: { "@type": "BusinessAudience", audienceType: service.audienceType },
      url,
    });
  }

  if (page.schema === "about") {
    blocks.push(organizationBlock(), pageBlock("AboutPage", page));
  }

  if (page.schema === "contact") {
    blocks.push(pageBlock("ContactPage", page));
  }

  if (page.schema === "webpage") {
    blocks.push(pageBlock("WebPage", page));
  }

  if (page.breadcrumbs && page.breadcrumbs.length > 0) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: page.breadcrumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: platformCanonical(crumb.path),
      })),
    });
  }

  if (faqs && faqs.length > 0) {
    blocks.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    });
  }

  return blocks;
}

export function jsonLdScript(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
