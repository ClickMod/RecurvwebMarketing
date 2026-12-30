# Build prompt for Grok Build: platform.recurv.tech

Paste everything below the line into Grok Build. Start it in plan mode, so it shows a plan before it writes any files. Before you paste, check that the Paper MCP server is connected (`/mcps` should list the Paper tools).

---

## Task

Build the marketing website for **platform.recurv.tech** from the finished designs in Paper. Build all 13 pages and their routes, plus 2 thank-you pages. Match the designs and use their copy word for word.

Start in plan mode. Before you write any code:

1. Connect to the Paper MCP server and open the file and page listed below.
2. Read every artboard: the structure (JSX), the styles, and a screenshot of each one.
3. Show me a plan with: the design tokens you pull out, the shared components, one route per page, and the questions marked OPEN below.

Wait for me to approve the plan, and for my answers to the OPEN items, before you build.

## Where the designs are (Paper MCP)

- Paper file: **"Recurv Website"**, file id `01MASX35AE7MB0N0CDX71NA1XZ`
- Page: **"Platform site (platform.recurv.tech)"**, page id `Pa5`
- Use only page `Pa5`. The other pages in this file are the existing recurv.tech site. They are not part of this build.
- Each page has one artboard, 1440 px wide:

| Page | Artboard name | Artboard id | Route |
|---|---|---|---|
| PG-1 Home | PG-1 Home | `aRI7` | `/` |
| PG-2 Platform overview | PG-2 Platform overview | `aRUK` | `/platform` |
| PG-3 Back office and accounting | PG-3 Back office and accounting | `aS2E` | `/platform/back-office` |
| PG-4 Merchant portal | PG-4 Merchant portal | `aSA4` | `/platform/merchant-portal` |
| PG-5 Consumer sign-up and channels | PG-5 Consumer sign-up and channels | `aSGX` | `/platform/consumer-channels` |
| PG-6 API and MCP | PG-6 API and MCP | `aSO2` | `/platform/api` |
| PG-7 Deployment and support | PG-7 Deployment and support | `aSVM` | `/platform/deployment` |
| PG-8 For banks | PG-8 For banks | `aT3U` | `/solutions/banks` |
| PG-9 For payment processors | PG-9 For payment processors | `aTC7` | `/solutions/payment-processors` |
| PG-10 For mobile money operators | PG-10 For mobile money operators | `aTI0` | `/solutions/mobile-money-operators` |
| PG-11 About | PG-11 About | `aTNT` | `/about` |
| PG-12 Download overview | PG-12 Download overview | `aTTM` | `/platform-overview` |
| PG-13 Book a demo | PG-13 Book a demo | `aTZF` | `/book-a-demo` |

If an id doesn't resolve, find the artboard by its name on page `Pa5`.

**Thank-you pages.** PG-12 and PG-13 each show their thank-you page as a second block on the same artboard. The block is labelled "AFTER THE FORM / THANK-YOU PAGE" or "AFTER BOOKING / THANK-YOU PAGE". Build each one as its own route:
- `/platform-overview/thank-you`: shown after the download form is sent. It starts the file download automatically and also shows the "Download the overview (PDF)" link.
- `/book-a-demo/thank-you`: shown after a demo is booked.

Also add `/privacy`, which the footer and the download form link to. Its content is OPEN.

## Design rules

- **Tokens.** Take colours, fonts, sizes, spacing and radii from the Paper styles, and set them up once as design tokens. What the designs use:
  - Fonts: Geist for headings and body; JetBrains Mono for the small uppercase labels.
  - Colours: ink `#0F0E14`, muted `#5B5969`, violet accent `#4F33D9`, lilac `#A89BF0`, lavender `#EEEBFC`, beige band `#F6F5F0`, border `#0F0E141A`.
  - Content width 1328 px inside 56 px side padding. Large cards and panels use a 16 px radius; buttons use 6 px.
- **Shared components.** Build these once and reuse them on every page: header with the Platform and Solutions menus, footer, section heading (eyebrow, H2 with the violet span, intro), dark panel, benefit grid, numbered parts list, steps, FAQ accordion, proof bar, final CTA, buttons, form fields, and the illustrated feature cards.
- **Responsive.** The artboards are desktop only (1440 px). Every page must also work well on tablet and mobile. Stack the columns, keep the reading order of the design, and turn the header nav into a mobile menu. Show me your mobile approach in the plan.
- **Feature images.** The cards marked "ILLUSTRATIVE DATA" are illustrations, not screenshots. Rebuild them as components or SVG with the same sample data. Don't swap in real product screens.
- **Placeholders.** These are still placeholders in the design. Keep them as clearly marked placeholders and don't invent content for them: the founder photo (PG-11), the overview cover (PG-12), and the booking calendar (PG-13).
- **Links.** Every "Book a demo" button goes to `/book-a-demo`. Every "Download overview" or "Take the platform overview to your team" link goes to `/platform-overview`. Each "→" link goes to the page it names. The footer link "Recurv in South Africa ↗" goes to `https://recurv.tech` in a new tab. "Clickmod" links to `https://clickmod.co.za`.

## Copy rules

The copy in the designs is approved. Use it **word for word**: no rewriting, shortening, adding or "improving". If text is cut off or unclear in Paper, read the full text node through MCP, and ask me if it's still unclear. Use British spelling, as in the designs.

Never add copy that breaks these rules:

- No prices, fees, pricing pages or fee models.
- No PCI DSS, ISO or regulator badges or claims.
- No figures in proof. Proof is only "Proven and live in South Africa", kept on its own and never next to items that are set up per client.
- Never say or suggest that a bank, payment processor or mobile money operator already uses Recurv. No customer logos and no testimonials.
- Never name a payment provider or an AI provider.
- MCP: only "Full API today, with an MCP layer delivered as part of your installation."
- Retries: only "Retries that work around weekends and public holidays". Never "smart" or "intelligent".
- Branding: "Fully branded as your own product when we install it".
- Hosting: "Installed in your preferred cloud or your own data centre".
- WhatsApp is one-way messaging. Never suggest consumers can chat or reply.
- Consumers approve a mandate with a one-time PIN (OTP). Never show or describe a drawn signature.

## SEO for each page

Set the title, meta description and canonical URL for each page, plus Open Graph tags. Add the JSON-LD schema listed for each page.

| Route | Title | Meta description | Schema |
|---|---|---|---|
| `/` | White Label Payment Platform for Recurring Payments \| Recurv | Recurv is a white label payment platform for banks, processors and mobile money operators. Add recurring payments under your brand. Book a demo. | Organization (name Recurv, parentOrganization Clickmod) |
| `/platform` | White Label Payment Solution for Recurring Payments \| Recurv | See every part of the Recurv platform: back office, accounting, merchant portal, consumer channels and API, on top of your payment systems. | SoftwareApplication (FinanceApplication, no offers or price) |
| `/platform/back-office` | Payment Reconciliation Software and Back Office \| Recurv | Run merchants, fees, settlement and payouts from one back office, with double-entry accounting that keeps every book balanced. Book a demo. | SoftwareApplication |
| `/platform/merchant-portal` | White Label Merchant Portal for Recurring Billing \| Recurv | Give every business customer its own payments portal under your brand: plans, collections, branded invoices and payouts. Book a demo. | SoftwareApplication |
| `/platform/consumer-channels` | Digital Mandates, Sign-up and WhatsApp Billing \| Recurv | Let consumers sign up and give their direct debit mandate online, then keep them informed by WhatsApp, SMS and email. Book a demo. | SoftwareApplication |
| `/platform/api` | Recurring Payments API and MCP for Merchants \| Recurv | Merchants connect their accounting, ERP and CRM to your platform through a full API. An MCP layer comes with your installation. Book a demo. | SoftwareApplication |
| `/platform/deployment` | Deploy Recurv in Your Cloud or Data Centre \| Recurv | Recurv is installed in your preferred cloud or your own data centre, fully branded as your own product, then supported and upgraded. Book a demo. | SoftwareApplication |
| `/solutions/banks` | White Label Recurring Payments for Banks \| Recurv | Offer recurring payments to your business banking customers under your own brand. New fee income, and customers who stay. Book a demo. | Service (audience: banks) |
| `/solutions/payment-processors` | White Label Recurring Billing for Payment Processors \| Recurv | Give your merchants recurring billing, mandates and reconciliation under your brand. More value to sell, and merchants who stay. Book a demo. | Service (audience: payment processors) |
| `/solutions/mobile-money-operators` | Recurring Payments for Mobile Money Platforms \| Recurv | Add recurring collections to your mobile money platform, under your brand. Merchants who stay and more wallet activity. Book a demo. | Service (audience: mobile money operators) |
| `/about` | About Recurv: the Team Behind the Platform \| Recurv | Recurv is built and supported by Clickmod, a software engineering company with 12 engineers. Its founder has a banking background. Book a demo. | Organization (parentOrganization Clickmod, founder Riaan Backer) |
| `/platform-overview` | Download the Recurv Platform Overview \| Recurv | Get the Recurv platform overview to share with your team: what it does, how it fits your payment systems, and how it is deployed. | none |
| `/book-a-demo` | Book an Online Demo of the Recurv Platform \| Recurv | Book an online meeting and see the Recurv platform working: the back office, merchant portal, consumer sign-up and API. | ContactPage |

Thank-you pages and `/privacy`: noindex.

Also add a sitemap.xml and a robots.txt. Every page needs one H1, real heading levels, alt text on illustrations, visible focus states and labelled form fields.

## Forms

- **Download overview** (`/platform-overview`). Fields: Name, Work email, Company, Company type (Bank, Payment processor, Mobile money operator, Other), Country. All required, and Work email must be a valid email. On submit, send the details to the CRM (OPEN), then go to `/platform-overview/thank-you`, where the PDF download starts. The PDF file is OPEN.
- **Book a demo** (`/book-a-demo`). The booking calendar comes from a booking tool (OPEN). Build the page layout and leave a clearly marked slot where the tool will be embedded. The fields shown in the design (Name, Work email, Company, Company type, Country) may come from the booking tool itself. Ask me before you build a separate form for them. The fallback email on the page is riaan@clickmod.co.za.

Keep the CRM and booking tool connections behind one small adapter or config each, so they can be plugged in later.

## OPEN items: ask me, don't guess

1. **Tech stack and codebase.** Which framework, hosting and repository? Is this a new project or added to an existing one?
2. **CRM** that receives the download form details, and how to connect to it.
3. **Booking tool** for the demo calendar (embed code or link).
4. **Overview PDF** for the download, and where it's hosted.
5. **Founder photo** for About, and the **overview cover image** for the download page.
6. **Privacy page** content for `/privacy`.
7. **Logo files** and favicon (read the logo from the Paper header if you can export it, and confirm with me).
8. **Sample bank name.** Some hero illustrations show "Bank ABC" as the sample white-label bank. Ask me whether to keep that name or use a neutral one before you build it.
9. **Analytics**, cookie consent and tracking: not decided.

## Done means

- All 13 routes plus the 2 thank-you pages are built, matching the Paper artboards at 1440 px and working well on mobile.
- The copy matches the designs word for word, and no rule above is broken.
- The header, footer and every link work.
- Titles, descriptions, schema, sitemap and robots are in place.
- A short list of anything that didn't match the design, and every placeholder left open.
