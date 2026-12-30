# SEO file for Grok Build: platform.recurv.tech

Version 1, 2026-12-30. Give this file to Grok Build together with the build prompt. **It replaces the "SEO for each page" section of the build prompt.** Where the two differ, follow this file.

This file covers SEO only: page titles, meta descriptions, canonical URLs, social tags, headings, structured data, sitemap, robots and technical rules. It does not change any page copy. The copy in the Paper designs stays word for word.

## 1. Site-wide settings

| Setting | Value |
|---|---|
| Domain | `https://platform.recurv.tech` (https only, no `www`) |
| Language | `<html lang="en">`. One language version, so no hreflang tags. |
| URL style | Lowercase, hyphens, **no trailing slash** (`/platform/back-office`, not `/platform/back-office/`). Redirect the other form with a 301. Home is `/`. |
| Title format | `<Page title> \| Recurv`. Keep every title at 60 characters or fewer. |
| Meta description | 115 to 155 characters. Use the exact text in section 3. |
| Canonical | Every indexed page has a self-referencing absolute canonical, e.g. `<link rel="canonical" href="https://platform.recurv.tech/platform">`. |
| Robots meta | Indexed pages: `index, follow, max-image-preview:large, max-snippet:-1`. Thank-you pages, `/privacy` and the 404 page: `noindex, follow`. |
| Site name | "Recurv" (set `og:site_name` and the `WebSite` schema below, so search engines show "Recurv" as the site name). |
| Favicon | `favicon.ico` (32 px), `icon.svg`, `apple-touch-icon.png` (180 px), and a `site.webmanifest` with name "Recurv". Logo files are an OPEN item in the build prompt. |
| Theme colour | `<meta name="theme-color" content="#0F0E14">` |

## 2. Keyword research summary

Source: DataForSEO, Google Ads search volume, worldwide, English, average monthly searches over the last 12 months, run 2026-12-27 and 2026-12-30. Search volume for this market is small. Most visitors will come from sales conversations and AI answers, so the titles and descriptions are written to be clear to a bank or processor first and to match search second.

| Keyword | Volume/mo | Use |
|---|---|---|
| white label payment platform | 70 | Home, main |
| white label payment solution | 140 | Platform overview, main |
| recurring payments platform | 70 | Home and platform overview, variant |
| recurring billing platform | 390 | Merchant portal, variant (description only: most searchers are businesses buying billing for themselves) |
| recurring billing software | 590 | Same as above |
| recurring payments software | 110 | Platform overview, variant |
| payment reconciliation software | 480 | Back office, main |
| automated payouts | 110 | Back office, variant |
| settlement and reconciliation | 90 | Back office, variant |
| merchant payouts | 90 | Back office, variant |
| merchant onboarding software | 30 | Back office, variant |
| digital mandate | 30 | Consumer channels, main |
| direct debit mandate | 1,300 | Consumer channels, description (mostly consumers, so a long shot) |
| mandate management | 90 | Consumer channels, variant |
| direct debit software | 70 | Consumer channels, variant |
| recurring payments api | 30 | API, main |
| direct debit api | 40 | API, variant |
| white label payment software | 20 | Deployment, variant |
| mobile money platform | 210 | Mobile money operators, main |
| mobile money api | 110 | Mobile money operators, variant |
| payment collection software | 170 | Banks and processors, variant |

**Do not target these** (wrong product or wrong searcher):

- white label payment gateway (1,000): gateway vendors. Recurv is not a gateway. Only the home page FAQ uses the word, to say so.
- payment orchestration platform (1,300): routing between processors, a different product.
- merchant portal (60,500): people logging in to their own provider's portal.
- emandate / e-mandate (8,100): consumers, mostly one country's bank mandates.
- whatsapp billing (1,000): mostly about WhatsApp's own business pricing. Recurv only sends one-way WhatsApp messages, so this word stays out of titles.
- double entry accounting software (590): small-business accounting packages.
- banking as a service platform (110) and embedded finance platform (320): different products.

No measured volume (fine to use in copy, no traffic expected): payment software for banks, recurring payments for banks, payment platform for banks, white label recurring billing, mobile money recurring payments, on premise payment software.

## 3. Per page

Use these values exactly. Character counts include spaces and " | Recurv".

### PG-1 Home: `/`

- **Title (60):** White Label Payment Platform for Recurring Payments | Recurv
- **Meta description (144):** Recurv is a white label payment platform for banks, processors and mobile money operators. Add recurring payments under your brand. Book a demo.
- **H1 (from design):** Earn more from the business customers you already have
- **Main keyword placement:** title, eyebrow "White label recurring payments platform", first sentence of the hero. Variant "recurring payments platform" in the Benefits H2.
- **Schema:** `Organization`, `WebSite`, `FAQPage` (from the on-page FAQ).

### PG-2 Platform overview: `/platform`

- **Title (60):** White Label Payment Solution for Recurring Payments | Recurv
- **Meta description (150):** Recurv is a white label payment solution for recurring payments: back office, accounting, merchant portal, consumer channels and API, on your systems.
- **H1 (from design):** A recurring payments platform that adds new value to the payment systems you run
- **Schema:** `SoftwareApplication`, `BreadcrumbList` (Home > Platform).
- *Changed from the build prompt:* the description now holds the main keyword.

### PG-3 Back office and accounting: `/platform/back-office`

- **Title (56):** Payment Reconciliation Software and Back Office | Recurv
- **Meta description (139):** Run merchants, fees, settlement and payouts from one back office, with double-entry accounting that keeps every book balanced. Book a demo.
- **H1 (from design):** Run every merchant, fee and payout from one back office, with books that balance
- **Schema:** `SoftwareApplication`, `BreadcrumbList` (Home > Platform > Back office and accounting).

### PG-4 Merchant portal: `/platform/merchant-portal`

- **Title (58):** White Label Merchant Portal for Recurring Billing | Recurv
- **Meta description (142):** Give every business customer its own recurring billing portal under your brand: plans, collections, branded invoices and payouts. Book a demo.
- **H1 (from design):** Give every business customer its own payments portal, under your brand
- **Schema:** `SoftwareApplication`, `BreadcrumbList` (Home > Platform > Merchant portal).
- *Changed from the build prompt:* "payments portal" became "recurring billing portal" in the description, to match the 390/mo variant.

### PG-5 Consumer sign-up and channels: `/platform/consumer-channels`

- **Title (57):** Digital Mandates and Direct Debit Sign-up Online | Recurv
- **Meta description (144):** Consumers sign up online and approve their direct debit mandate with a one-time PIN, then get reminders by WhatsApp, SMS and email. Book a demo.
- **H1 (from design):** Let consumers sign up and give their mandate online, then keep them informed
- **Schema:** `SoftwareApplication`, `BreadcrumbList` (Home > Platform > Consumer sign-up and channels).
- *Changed from the build prompt:* "WhatsApp Billing" is out of the title (that search is about WhatsApp's own pricing), and the description now says the mandate is approved with a one-time PIN.

### PG-6 API and MCP: `/platform/api`

- **Title (53):** Recurring Payments API and MCP for Merchants | Recurv
- **Meta description (142):** Merchants connect their accounting, ERP and CRM through a full recurring payments API. An MCP layer comes with your installation. Book a demo.
- **H1 (from design):** Connect any merchant's business systems through a full recurring payments API
- **Schema:** `SoftwareApplication`, `BreadcrumbList` (Home > Platform > API and MCP).
- *Changed from the build prompt:* the description now holds the main keyword. Do not link to public API docs: docs are shared after a client signs up.

### PG-7 Deployment and support: `/platform/deployment`

- **Title (51):** Deploy Recurv in Your Cloud or Data Centre | Recurv
- **Meta description (145):** Recurv is installed in your preferred cloud or your own data centre, fully branded as your own product, then supported and upgraded. Book a demo.
- **H1 (from design):** Your platform, in your environment, under your brand
- **Schema:** `SoftwareApplication`, `FAQPage` (from the on-page FAQ), `BreadcrumbList` (Home > Platform > Deployment and support).

### PG-8 For banks: `/solutions/banks`

- **Title (49):** White Label Recurring Payments for Banks | Recurv
- **Meta description (134):** Offer recurring payments to your business banking customers under your own brand. New fee income, and customers who stay. Book a demo.
- **H1 (from design):** Earn more from your business banking customers, with recurring payments under your brand
- **Schema:** `Service` (audience: banks), `BreadcrumbList` (Home > Solutions > For banks).

### PG-9 For payment processors: `/solutions/payment-processors`

- **Title (53):** White Label Recurring Billing for Processors | Recurv
- **Meta description (141):** Give your merchants recurring billing, mandates and reconciliation under your brand. More value to sell, and merchants who stay. Book a demo.
- *Changed from the build prompt:* title shortened to fit 60 characters ("Payment Processors" became "Processors").
- **H1 (from design):** Give your merchants more than processing, under your own brand
- **Schema:** `Service` (audience: payment processors), `BreadcrumbList` (Home > Solutions > For payment processors).

### PG-10 For mobile money operators: `/solutions/mobile-money-operators`

- **Title (54):** Recurring Payments for Mobile Money Platforms | Recurv
- **Meta description (132):** Add recurring collections to your mobile money platform, under your brand. Merchants who stay and more wallet activity. Book a demo.
- **H1 (from design):** Turn one-off wallet payments into recurring collections, under your brand
- **Schema:** `Service` (audience: mobile money operators), `BreadcrumbList` (Home > Solutions > For mobile money operators).

### PG-11 About: `/about`

- **Title (51):** About Recurv: the Team Behind the Platform | Recurv
- **Meta description (143):** Recurv is built and supported by Clickmod, a software engineering company with 12 engineers. Its founder has a banking background. Book a demo.
- **H1 (from design):** The team that built and runs Recurv
- **Schema:** `AboutPage` with `mainEntity` = the `Organization` (with `founder`), `BreadcrumbList` (Home > About).

### PG-12 Download overview: `/platform-overview`

- **Title (46):** Download the Recurv Platform Overview | Recurv
- **Meta description (129):** Get the Recurv platform overview to share with your team: what it does, how it fits your payment systems, and how it is deployed.
- **H1 (from design):** The Recurv platform overview
- **Robots:** index, follow (someone searching for "Recurv platform overview" should find it).
- **Schema:** `WebPage`, `BreadcrumbList` (Home > Platform overview).
- **The PDF itself:** send `X-Robots-Tag: noindex` with the PDF file, so search engines don't send people past the form.

### PG-13 Book a demo: `/book-a-demo`

- **Title (51):** Book an Online Demo of the Recurv Platform | Recurv
- **Meta description (119):** Book an online meeting and see the Recurv platform working: the back office, merchant portal, consumer sign-up and API.
- **H1 (from design):** Book an online demo of the Recurv platform
- **Schema:** `ContactPage`, `FAQPage` (from the on-page FAQ), `BreadcrumbList` (Home > Book a demo).

### Not indexed

| Route | Title | Robots |
|---|---|---|
| `/platform-overview/thank-you` | Your Recurv Platform Overview Is Ready \| Recurv | noindex, follow. Leave out of the sitemap. |
| `/book-a-demo/thank-you` | Your Recurv Demo Is Booked \| Recurv | noindex, follow. Leave out of the sitemap. |
| `/privacy` | Privacy Policy \| Recurv | noindex, follow. Leave out of the sitemap. |
| 404 page | Page Not Found \| Recurv | noindex. Return a real 404 status code. |

## 4. Social tags (every indexed page)

```html
<meta property="og:type" content="website">
<meta property="og:site_name" content="Recurv">
<meta property="og:locale" content="en_GB">
<meta property="og:title" content="{title without ' | Recurv'}">
<meta property="og:description" content="{meta description}">
<meta property="og:url" content="{canonical URL}">
<meta property="og:image" content="https://platform.recurv.tech/og/{page-slug}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{short description of the image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{same as og:title}">
<meta name="twitter:description" content="{meta description}">
<meta name="twitter:image" content="{same as og:image}">
```

**Share images.** Make one 1200 × 630 PNG per indexed page from the design tokens: dark ink background `#0F0E14`, the Recurv logo, the page H1 in Geist, and a violet `#4F33D9` accent. No figures, no customer logos, no bank names. If there's no time for one per page, use one site image (`/og/default.png`) for all of them.

## 5. Structured data (JSON-LD)

Put each block in a `<script type="application/ld+json">` in the page head. Use only facts in this file. Never add `offers`, `price`, `aggregateRating`, `review` or customer names.

**Organization** (home page, and referenced by `@id` everywhere else):

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://platform.recurv.tech/#organization",
  "name": "Recurv",
  "url": "https://platform.recurv.tech",
  "logo": "https://platform.recurv.tech/logo.png",
  "description": "Recurv is a white label recurring payments platform for banks, payment processors and mobile money operators.",
  "sameAs": ["https://recurv.tech"],
  "parentOrganization": {
    "@type": "Organization",
    "name": "Clickmod",
    "url": "https://clickmod.co.za"
  },
  "founder": {
    "@type": "Person",
    "name": "Riaan Backer"
  }
}
```

Add an `"email"` property with the same contact email that the Book a demo page shows.

**WebSite** (home page only):

```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://platform.recurv.tech/#website",
  "name": "Recurv",
  "url": "https://platform.recurv.tech",
  "publisher": { "@id": "https://platform.recurv.tech/#organization" },
  "inLanguage": "en"
}
```

**SoftwareApplication** (PG-2 to PG-7; set `description` per page from section 3):

```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Recurv platform",
  "applicationCategory": "FinanceApplication",
  "operatingSystem": "Web",
  "url": "{canonical URL}",
  "description": "{meta description}",
  "publisher": { "@id": "https://platform.recurv.tech/#organization" }
}
```

Leave `offers` out on purpose: there is no public price.

**Service** (PG-8 to PG-10):

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "White label recurring payments for banks",
  "serviceType": "White label recurring payments platform",
  "description": "{meta description}",
  "provider": { "@id": "https://platform.recurv.tech/#organization" },
  "areaServed": "Worldwide",
  "audience": { "@type": "BusinessAudience", "audienceType": "Banks" },
  "url": "{canonical URL}"
}
```

For PG-9 use name "White label recurring billing for payment processors" and audienceType "Payment processors". For PG-10 use name "Recurring payments for mobile money platforms" and audienceType "Mobile money operators".

**FAQPage** (PG-1, PG-7, PG-13): build it from the questions and answers on the page, **word for word**, so the schema and the visible text always match. Don't add questions that aren't on the page.

**BreadcrumbList** (every page except home): use the trail in section 3, with the page names as they appear in the header menu and absolute URLs.

**ContactPage** (PG-13), **AboutPage** (PG-11), **WebPage** (PG-12): `name` = title without " | Recurv", `url` = canonical, `isPartOf` = `{ "@id": "https://platform.recurv.tech/#website" }`.

Check every page with the Schema.org validator and Google's Rich Results Test before launch.

## 6. Headings and content markup

- One `<h1>` per page, exactly the H1 in section 3 (it's the design's text).
- Section headings in the design are `<h2>`; card and step titles inside a section are `<h3>`. Don't skip levels, and don't use heading tags for styling (eyebrows and small mono labels are `<p>` or `<span>`).
- FAQ questions and answers are real text in the HTML source, so search engines and AI answers can read them. An accordion is fine if the answer text is in the page source.
- Use `<header>`, `<nav>`, `<main>`, `<section>` and `<footer>` landmarks. Breadcrumbs, if shown, go in a `<nav aria-label="Breadcrumb">`.
- Links use descriptive anchor text from the design ("Back office and accounting →"), never "click here".

## 7. Images

- **Illustrations ("ILLUSTRATIVE DATA" cards):** build as inline SVG or components, so their text is real text. Give each one a short `aria-label` or `<title>` that says what it shows, e.g. "Illustration of a merchant list in the Recurv back office, with sample data".
- **Raster images:** WebP or AVIF, explicit `width` and `height` (no layout shift), `loading="lazy"` below the fold, and the hero image eager with `fetchpriority="high"`.
- **File names:** lowercase and descriptive, e.g. `recurv-merchant-portal-illustration.webp`.
- **Alt text:** describe what's shown in plain words. Don't stuff keywords. Decorative shapes get `alt=""`.

## 8. sitemap.xml and robots.txt

`/sitemap.xml` lists the 13 indexed pages only, with `<lastmod>` set to the build date. Generate it at build time:

```
https://platform.recurv.tech/
https://platform.recurv.tech/platform
https://platform.recurv.tech/platform/back-office
https://platform.recurv.tech/platform/merchant-portal
https://platform.recurv.tech/platform/consumer-channels
https://platform.recurv.tech/platform/api
https://platform.recurv.tech/platform/deployment
https://platform.recurv.tech/solutions/banks
https://platform.recurv.tech/solutions/payment-processors
https://platform.recurv.tech/solutions/mobile-money-operators
https://platform.recurv.tech/about
https://platform.recurv.tech/platform-overview
https://platform.recurv.tech/book-a-demo
```

`/robots.txt` on production:

```
User-agent: *
Allow: /
Disallow: /platform-overview/thank-you
Disallow: /book-a-demo/thank-you

Sitemap: https://platform.recurv.tech/sitemap.xml
```

AI answer crawlers are allowed on purpose: AI answers are expected to be a main way buyers find Recurv. Don't block them.

**Staging and preview builds:** serve `User-agent: *` with `Disallow: /` and an `X-Robots-Tag: noindex` header, so test copies never get indexed. Production must not carry either.

## 9. Technical rules

- **Rendered HTML.** Every page must arrive as full HTML from the server (static generation or server rendering). Titles, meta tags, canonical, JSON-LD, headings and body copy must be in the first HTML response, not added by JavaScript after load. Many crawlers and AI bots don't run JavaScript.
- **Core Web Vitals targets** on mobile: LCP under 2.5 s, INP under 200 ms, CLS under 0.1. Self-host the Geist and JetBrains Mono fonts, preload the weights used above the fold, and use `font-display: swap`.
- **Redirects:** `http` to `https`, and trailing slash to no trailing slash, all with 301.
- **Status codes:** a real 404 for unknown URLs, no soft 404s.
- **Mobile:** responsive, `<meta name="viewport" content="width=device-width, initial-scale=1">`, tap targets at least 44 px.
- **Forms:** the download and demo forms must not block the page from rendering. Third-party booking or CRM scripts load after the main content.
- **Analytics** is an OPEN item in the build prompt. When it's chosen, it must not delay the first render.
- **Optional `llms.txt`:** a plain-text file at `/llms.txt` that lists the 13 pages with their title and meta description, to help AI tools read the site. It uses the same text as section 3 and nothing else.

## 10. Links between the two Recurv sites

- recurv.tech (South Africa, direct merchants, debit order terms) and platform.recurv.tech (worldwide, institutions, white label terms) are separate sites with separate keywords. Don't copy pages or text between them, and don't set cross-domain canonicals.
- The platform footer already links "Recurv in South Africa ↗" to `https://recurv.tech`. Add a matching footer link on recurv.tech pointing to `https://platform.recurv.tech` (for example "Recurv for banks and processors"), so search engines find the new site sooner.

## 11. Launch checklist (for Riaan, after the build)

1. `platform.recurv.tech` has no DNS record yet (checked 2026-12-29). Point the subdomain at the host first.
2. Search Console: the existing `sc-domain:recurv.tech` domain property covers the subdomain. Submit `https://platform.recurv.tech/sitemap.xml` there.
3. Use URL Inspection to request indexing for the home page, PG-2 and PG-8 to PG-10.
4. Check that production robots.txt and meta robots are the production versions, not staging.
5. Run the Rich Results Test on PG-1, PG-7 and PG-13 (FAQ) and one feature page (SoftwareApplication).
6. Add the recurv.tech footer link to the platform site.
7. After 4 to 6 weeks, check impressions per page in Search Console.

## 12. Changes

- 2026-12-30: version 1. Replaces the SEO table in the build prompt. Changes to that table: PG-9 title shortened to fit 60 characters; PG-2, PG-4 and PG-6 descriptions now hold their keywords; PG-5 title drops "WhatsApp Billing" and its description says the mandate is approved with a one-time PIN. Added WebSite, BreadcrumbList, FAQPage and AboutPage schema, social tags, image, sitemap, robots and technical rules.
