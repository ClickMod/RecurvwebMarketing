import { ReactNode } from "react";
import { Eyebrow } from "@/components/platform/Eyebrow";
import { theme as t } from "@/components/theme";

export function SectionHeading({
  eyebrow,
  title,
  accent,
  intro,
  action,
  wide = false,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  intro?: string;
  action?: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between lg:gap-14">
      <div className={`flex flex-col gap-4 ${wide ? "max-w-[760px]" : "max-w-[560px]"}`}>
        <Eyebrow tone="violet">{eyebrow}</Eyebrow>
        <h2
          className="m-0"
          style={{
            fontSize: "var(--fs-platform-h2)",
            fontFamily: t.fontDisplay,
            fontWeight: 500,
            letterSpacing: "-0.035em",
            lineHeight: 1.04,
            color: t.ink,
          }}
        >
          {title}
          {accent ? (
            <>
              {" "}
              <span style={{ color: t.primary }}>{accent}</span>
            </>
          ) : null}
        </h2>
      </div>
      {(intro || action) && (
        <div className="flex max-w-[560px] flex-col gap-5 lg:pt-9">
          {intro ? (
            <p className="m-0 text-[16px] leading-7 lg:text-[17px] lg:leading-[27px]" style={{ color: t.inkSoft, fontFamily: t.fontBody }}>
              {intro}
            </p>
          ) : null}
          {action}
        </div>
      )}
    </div>
  );
}
