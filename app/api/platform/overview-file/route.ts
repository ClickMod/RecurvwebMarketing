import { NextResponse } from "next/server";

export async function GET() {
  const pdfUrl = process.env.PLATFORM_OVERVIEW_PDF_URL?.trim();
  if (!pdfUrl) {
    return NextResponse.json({ error: "The overview PDF is not connected yet." }, { status: 404 });
  }

  const upstream = await fetch(pdfUrl);
  if (!upstream.ok || !upstream.body) {
    return NextResponse.json({ error: "The overview PDF could not be downloaded." }, { status: 502 });
  }

  return new NextResponse(upstream.body, {
    status: 200,
    headers: {
      "Content-Type": upstream.headers.get("content-type") ?? "application/pdf",
      "Content-Disposition": 'attachment; filename="recurv-platform-overview.pdf"',
      "X-Robots-Tag": "noindex",
    },
  });
}
