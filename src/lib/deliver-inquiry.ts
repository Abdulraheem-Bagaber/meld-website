import "server-only";
import type { Inquiry } from "./inquiry";

/**
 * Sends an inquiry to whichever channel is configured:
 *
 * 1. Email through Resend: RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL
 * 2. A webhook (CRM, n8n, Make, Zapier): CONTACT_WEBHOOK_URL
 *
 * If both are set, both must succeed. If neither is set the caller is told so,
 * and the visitor sees that nothing was sent.
 */
export type Delivery = "sent" | "unconfigured" | "failed";

const TIMEOUT_MS = 8000;
const oneLine = (value: string) => value.replace(/\s+/g, " ").trim();

async function post(url: string, headers: Record<string, string>, body: unknown) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: "no-store",
  });
  // Log the status only. Inquiries contain personal data and stay out of logs.
  if (!response.ok) throw new Error(`${new URL(url).host} responded ${response.status}`);
}

export async function deliverInquiry(inquiry: Inquiry, locale: string): Promise<Delivery> {
  const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL, CONTACT_WEBHOOK_URL, CONTACT_WEBHOOK_SECRET } = process.env;
  const jobs: Promise<void>[] = [];

  if (RESEND_API_KEY && CONTACT_FROM_EMAIL && CONTACT_TO_EMAIL) {
    jobs.push(
      post(
        "https://api.resend.com/emails",
        { Authorization: `Bearer ${RESEND_API_KEY}` },
        {
          from: CONTACT_FROM_EMAIL,
          to: CONTACT_TO_EMAIL.split(",").map((address) => address.trim()),
          reply_to: inquiry.email,
          subject: oneLine(`New inquiry: ${inquiry.company} (${inquiry.service})`),
          text: [
            `Name: ${oneLine(inquiry.name)}`,
            `Company: ${oneLine(inquiry.company)}`,
            `Email: ${inquiry.email}`,
            `Service: ${inquiry.service}`,
            `Site language: ${locale}`,
            "",
            inquiry.message,
          ].join("\n"),
        },
      ),
    );
  }

  if (CONTACT_WEBHOOK_URL) {
    const headers: Record<string, string> = CONTACT_WEBHOOK_SECRET ? { Authorization: `Bearer ${CONTACT_WEBHOOK_SECRET}` } : {};
    jobs.push(post(CONTACT_WEBHOOK_URL, headers, { ...inquiry, locale, submittedAt: new Date().toISOString() }));
  }

  if (jobs.length === 0) return "unconfigured";

  const results = await Promise.allSettled(jobs);
  const failures = results.filter((result) => result.status === "rejected");
  failures.forEach((failure) => console.error("Inquiry delivery failed:", (failure.reason as Error).message));
  return failures.length === 0 ? "sent" : "failed";
}
