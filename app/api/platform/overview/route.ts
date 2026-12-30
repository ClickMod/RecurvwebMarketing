import { NextResponse } from "next/server";
import { submitDownloadLead } from "@/lib/platform/crm";

const COMPANY_TYPES = new Set(["Bank", "Payment processor", "Mobile money operator", "Other"]);

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  const name = String(body?.name ?? "").trim();
  const email = String(body?.email ?? "").trim();
  const company = String(body?.company ?? "").trim();
  const companyType = String(body?.companyType ?? "").trim();
  const country = String(body?.country ?? "").trim();

  if (!name || !email || !company || !companyType || !country) {
    return NextResponse.json({ error: "Please complete every field." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid work email." }, { status: 400 });
  }
  if (!COMPANY_TYPES.has(companyType)) {
    return NextResponse.json({ error: "Choose a company type." }, { status: 400 });
  }

  const result = await submitDownloadLead({ name, email, company, companyType, country });
  if (!result.ok) {
    return NextResponse.json({ error: result.error ?? "The overview request could not be sent." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
