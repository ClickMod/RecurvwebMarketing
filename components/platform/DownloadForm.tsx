"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { platformButtonVariants, platformCtaMotion } from "@/components/platform/PlatformButton";
import { theme as t } from "@/components/theme";

const COMPANY_TYPES = ["Bank", "Payment processor", "Mobile money operator", "Other"];

export function DownloadForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const payload = {
      name: String(form.get("name") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      company: String(form.get("company") ?? "").trim(),
      companyType: String(form.get("companyType") ?? "").trim(),
      country: String(form.get("country") ?? "").trim(),
    };

    if (!payload.name || !payload.email || !payload.company || !payload.companyType || !payload.country) {
      setError("Please complete every field.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      setError("Enter a valid work email.");
      return;
    }

    setPending(true);
    const response = await fetch("/api/platform/overview", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setPending(false);
    if (!response.ok) {
      setError("The overview request could not be sent.");
      return;
    }
    router.push("/platform-overview/thank-you");
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5 rounded-2xl border p-6 lg:p-12" style={{ borderColor: t.line }} noValidate>
      <p className="m-0 text-[11px]" style={{ color: t.primary, fontFamily: t.fontMono, letterSpacing: "0.1364em" }}>
        GET THE OVERVIEW
      </p>
      <h2
        className="m-0 pb-2"
        style={{
          fontSize: "var(--fs-platform-proof)",
          fontFamily: t.fontDisplay,
          fontWeight: 500,
          letterSpacing: "-0.03em",
          color: t.ink,
        }}
      >
        Where should we send it?
      </h2>
      <Field label="Name" name="name" />
      <Field label="Work email" name="email" type="email" />
      <Field label="Company" name="company" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-[13px] font-medium" style={{ color: t.ink }}>
          Company type
          <select
            name="companyType"
            required
            defaultValue="Bank"
            className="min-h-[46px] rounded-md border px-3.5 text-[16px] font-normal"
            style={{ borderColor: t.lineStrong }}
          >
            {COMPANY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        <Field label="Country" name="country" />
      </div>
      {error ? (
        <p className="m-0 text-[14px]" style={{ color: t.warn }} role="alert">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className={`min-h-12 rounded-md px-5 py-4 text-[15px] font-medium disabled:pointer-events-none disabled:opacity-40 ${platformCtaMotion} ${platformButtonVariants.primary}`}
      >
        {pending ? "Sending…" : "Download the overview"}
      </button>
      <p className="m-0 text-[13px] leading-5" style={{ color: t.inkSoft }}>
        We use your details to send you the overview and to follow up about Recurv.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
}: {
  label: string;
  name: string;
  type?: string;
}) {
  return (
    <label className="flex flex-col gap-2 text-[13px] font-medium" style={{ color: t.ink }}>
      {label}
      <input
        name={name}
        type={type}
        required
        autoComplete={name === "email" ? "email" : name === "name" ? "name" : "organization"}
        className="min-h-[46px] rounded-md border px-3.5 text-[16px] font-normal"
        style={{ borderColor: t.lineStrong }}
      />
    </label>
  );
}
