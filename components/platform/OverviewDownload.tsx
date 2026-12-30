"use client";

import { useEffect } from "react";

export function OverviewDownload({ pdfUrl }: { pdfUrl: string | null }) {
  useEffect(() => {
    if (!pdfUrl) return;
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "recurv-platform-overview.pdf";
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }, [pdfUrl]);

  return null;
}
