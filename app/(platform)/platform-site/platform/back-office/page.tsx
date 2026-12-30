import type { Metadata } from "next";
import { PlatformJsonLd } from "@/components/platform/JsonLd";
import { BackOfficeScreens, BackOfficeVisual } from "@/components/platform/illustrations";
import { BuildingIcon, CalendarCheckIcon, FileIcon, LayoutIcon, RefreshIcon, TrendIcon } from "@/components/platform/icons";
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

export const metadata: Metadata = platformMetadata(PLATFORM_SEO.backOffice);

export default function BackOfficePage() {
  return (
    <>
      <PlatformJsonLd page={PLATFORM_SEO.backOffice} />
      <SplitHero
        eyebrow="PLATFORM  /  BACK OFFICE AND ACCOUNTING"
        title="Run every merchant, fee and payout from one back office,"
        accent="with books that balance."
        body="The Recurv back office gives your operations and finance teams one place to run your merchant base. It is payment reconciliation software and a full back office together: onboarding, fees, double-entry accounting, settlement and automatic payouts."
        chips={["ONBOARDING", "FEES", "LEDGERS", "SETTLEMENT", "PAYOUTS"]}
        visual={<BackOfficeVisual />}
      />
      <PlatformSection>
        <BackOfficeScreens />
      </PlatformSection>
      <PlatformSection>
        <SectionHeading
          eyebrow="HOW IT WORKS"
          title="What does each part of"
          accent="the Recurv back office do?"
          intro="Six parts work together, so your teams run merchants, money and books in one place."
        />
        <PartsList
          items={[
            { n: "01", icon: <LayoutIcon />, title: "Back office portal", body: "Your teams manage merchants, plans, mandates and payment runs in one portal. Support staff can open a merchant's account to help them." },
            { n: "02", icon: <BuildingIcon />, title: "Merchant onboarding", body: "Merchants apply online with their business details, directors and documents. Your team reviews and approves each application in the back office. Changes to a merchant's bank details also need approval." },
            { n: "03", icon: <TrendIcon size={20} />, title: "Configurable fees", body: "You set what you earn from each merchant. Fees can be flat, a percentage or tiered by count or volume, for each transaction type, payout and message. You also choose who pays each fee." },
            { n: "04", icon: <FileIcon />, title: "Double-entry accounting", body: "Recurv posts every movement of money to T-accounts, with a debit and a credit for each entry. Each merchant has its own ledger, and the trial balance and journal are always available. So the books always balance." },
            { n: "05", icon: <RefreshIcon />, title: "Settlement and reconciliation engine", body: "Recurv imports settlements from your payment systems and matches them to each transaction. Items that do not match go to a queue for your team to review." },
            { n: "06", icon: <CalendarCheckIcon />, title: "Automatic merchant payouts", body: "Recurv pays merchants on a schedule that you set, or by hand when you choose. Every payout is posted to the accounting." },
          ]}
        />
      </PlatformSection>
      <PlatformSection>
        <SectionHeading
          eyebrow="USE CASES"
          title="When would your team use"
          accent="the Recurv back office?"
          intro="Three everyday moments for operations, support and risk teams."
        />
        <BenefitGrid
          items={[
            { kicker: "MONTH-END", title: "Month-end", body: "Finance runs the trial balance, checks the reconciliation queue, and closes the month with books that balance." },
            { kicker: "SUPPORT", title: "A merchant asks where a payment is", body: "Support finds the collection, its settlement and the payout in a few clicks." },
            { kicker: "RISK", title: "An audit of a settlement", body: "Risk follows one settlement from the import to each matched transaction and each journal entry." },
          ]}
        />
      </PlatformSection>
      <RelatedPages
        links={[
          { href: "/platform/merchant-portal", label: "Merchant portal →" },
          { href: "/platform/deployment", label: "Deployment and support →" },
        ]}
      />
      <FinalCta
        title="See the Recurv back office"
        accent="working."
        body="Book an online demo. We show you a payment run from collection to reconciliation and payout."
      />
    </>
  );
}
