export interface DownloadLead {
  name: string;
  email: string;
  company: string;
  companyType: string;
  country: string;
}

export interface CrmResult {
  ok: boolean;
  error?: string;
}

/**
 * Sends a download-form lead to the CRM.
 * No vendor is connected yet. Set PLATFORM_CRM_WEBHOOK_URL to post the lead.
 * Until then the adapter accepts the lead so the thank-you page can be reached,
 * and does not claim a CRM stored it.
 */
export async function submitDownloadLead(lead: DownloadLead): Promise<CrmResult> {
  const webhook = process.env.PLATFORM_CRM_WEBHOOK_URL;
  if (!webhook) {
    return { ok: true };
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
    });
    if (!response.ok) {
      return { ok: false, error: "The overview request could not be sent." };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "The overview request could not be sent." };
  }
}
