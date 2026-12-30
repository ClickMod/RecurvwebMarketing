import { theme as t } from "@/components/theme";

export function Eyebrow({
  children,
  tone = "violet",
}: {
  children: string;
  tone?: "muted" | "lilac" | "violet";
}) {
  const color = tone === "lilac" ? t.lilac : tone === "violet" ? t.primary : t.inkSoft;
  return (
    <p
      className="m-0 text-[11px] leading-[17px]"
      style={{
        color,
        fontFamily: t.fontMono,
        letterSpacing: "0.1364em",
      }}
    >
      {children}
    </p>
  );
}
