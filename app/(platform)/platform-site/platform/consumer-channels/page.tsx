import type { Metadata } from "next";
import { PlatformJsonLd } from "@/components/platform/JsonLd";
import { ConsumerHeroVisual, ConsumerScreens } from "@/components/platform/illustrations";
import { ChatIcon, FileIcon, LayoutIcon, PhoneIcon } from "@/components/platform/icons";
import {
  BenefitGrid,
  FinalCta,
  PartsList,
  PlatformSection,
  RelatedPages,
  SectionHeading,
  SplitHero,
} from "@/components/platform/sections";
import { PLATFORM_SEO, platformMetadata } from "@/lib/platform/seo";

export const metadata: Metadata = platformMetadata(PLATFORM_SEO.consumerChannels);

export default function ConsumerChannelsPage() {
  return (
    <>
      <PlatformJsonLd page={PLATFORM_SEO.consumerChannels} />
      <SplitHero
        eyebrow="PLATFORM  /  CONSUMER SIGN-UP AND CHANNELS"
        title="Let consumers sign up and give their mandate online,"
        accent="then keep them informed."
        body="Recurv gives your merchants' customers a simple way to sign up and pay. A consumer opens a sign-up link, gives a digital mandate, and is ready to pay. Recurv then sends reminders, invoices and notices on WhatsApp, with SMS and email alongside."
        chips={["SIGN-UP LINKS", "MANDATES", "WHATSAPP", "SMS", "EMAIL"]}
        visual={<ConsumerHeroVisual />}
      />
      <PlatformSection>
        <ConsumerScreens />
      </PlatformSection>
      <PlatformSection>
        <SectionHeading
          eyebrow="HOW IT WORKS"
          title="What does each"
          accent="Recurv consumer channel do?"
          intro="Four channels take a consumer from first link to every payment after it."
        />
        <PartsList
          items={[
            { n: "01", icon: <FileIcon />, title: "Digital mandates", body: "Consumers approve their direct debit mandate online with a one-time PIN, with no paper. Recurv supports personal and business mandates, with supporting documents, and card payments are stored securely as tokens." },
            { n: "02", icon: <PhoneIcon size={20} />, title: "Sign-up channels", body: "Merchants share sign-up links by WhatsApp, SMS and email. Recurv tracks each link from sent to opened, started and used. Merchants can also create mandates through the API." },
            { n: "03", icon: <ChatIcon />, title: "WhatsApp messages", body: "Recurv sends reminders, invoices, failed-payment notices and sign-up links on WhatsApp. SMS is used when WhatsApp does not reach the consumer, and email goes alongside. Merchants see when each message is delivered and read. The messages are one-way, so consumers do not make payments in the chat." },
            { n: "04", icon: <LayoutIcon />, title: "Web", body: "Consumers use sign-up pages and card checkout on the web. In the consumer portal, they sign in with a one-time code to see their subscriptions, invoices and payment methods." },
          ]}
        />
      </PlatformSection>
      <PlatformSection>
        <SectionHeading
          eyebrow="USE CASES"
          title="Where do Recurv's"
          accent="consumer channels help?"
          intro="Three moments in a consumer's month."
        />
        <BenefitGrid
          items={[
            { kicker: "SIGN-UP", title: "Signing up new members", body: "A gym sends a link after a trial class. The member signs up and gives a mandate on their phone before they leave." },
            { kicker: "REMINDER", title: "A reminder before payment", body: "A consumer gets a WhatsApp reminder before a payment, so the payment does not come as a surprise." },
            { kicker: "FAILED PAYMENT", title: "A failed payment", body: "The consumer gets a notice at once, and the merchant can retry the payment." },
          ]}
        />
      </PlatformSection>
      <RelatedPages
        links={[
          { href: "/platform/merchant-portal", label: "Merchant portal →" },
          { href: "/platform/api", label: "API and MCP →" },
        ]}
      />
      <FinalCta
        title="See the Recurv sign-up flow"
        accent="working."
        body="Book an online demo. We show you the flow from sign-up link to approved mandate."
      />
    </>
  );
}
