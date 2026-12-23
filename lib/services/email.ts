export interface EmailPayload {
  to: string;
  subject: string;
  html: string;
}

/**
 * Reusable email service.
 * Uses Resend HTTP API when RESEND_API_KEY is configured; otherwise logs safely.
 * Never throws so that email failures never reverse valid payment approvals.
 */
export async function sendEmail(payload: EmailPayload): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || "noreply@learn.waleedafzal.info";

  if (!apiKey) {
    console.info("[Email skipped - no RESEND_API_KEY]", {
      to: payload.to,
      subject: payload.subject,
    });
    return false;
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: payload.to,
        subject: payload.subject,
        html: payload.html,
      }),
    });

    if (!res.ok) {
      console.error("[Email delivery failed]", await res.text());
      return false;
    }

    return true;
  } catch (error) {
    console.error("[Email delivery error]", error);
    return false;
  }
}
