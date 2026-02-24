import type { IntakeFormData } from "@/lib/schemas";

type SubmissionData = IntakeFormData & {
  id: string;
  timestamp: string;
};

/**
 * Send an email notification for a new intake form submission.
 *
 * Currently a stub that logs to the console. To activate real email
 * delivery, uncomment the Resend integration below and set the
 * RESEND_API_KEY environment variable.
 */
export async function sendNotificationEmail(
  data: SubmissionData
): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.log(
      "Email notification skipped - RESEND_API_KEY not configured"
    );
    console.log(
      `Submission received: [${data.leadType.toUpperCase()}] ${data.name} <${data.email}> (ID: ${data.id})`
    );
    return;
  }

  /* ──────────────────────────────────────────────────────────────
   * Resend Integration (uncomment to activate)
   * ──────────────────────────────────────────────────────────────
   *
   * import { Resend } from "resend";
   *
   * const resend = new Resend(apiKey);
   *
   * const leadTypeLabel = {
   *   seller: "Business Seller",
   *   buyer: "Business Buyer",
   *   scaler: "Scale & Exit",
   * }[data.leadType];
   *
   * const fields = Object.entries(data)
   *   .filter(([key]) => !["leadType"].includes(key))
   *   .map(([key, value]) => {
   *     const label = key
   *       .replace(/([A-Z])/g, " $1")
   *       .replace(/^./, (s) => s.toUpperCase());
   *     return `<tr><td style="padding:4px 12px 4px 0;color:#a09b93;">${label}</td><td style="padding:4px 0;">${value}</td></tr>`;
   *   })
   *   .join("");
   *
   * await resend.emails.send({
   *   from: "Hedgestone Advisors <notifications@hedgestoneadvisors.com>",
   *   to: ["team@hedgestoneadvisors.com"],
   *   subject: `New ${leadTypeLabel} Inquiry from ${data.name}`,
   *   html: `
   *     <div style="font-family:system-ui,sans-serif;max-width:600px;">
   *       <h2 style="color:#2d7a50;">New ${leadTypeLabel} Inquiry</h2>
   *       <p>A new lead has submitted the intake form.</p>
   *       <table style="border-collapse:collapse;width:100%;">
   *         ${fields}
   *       </table>
   *       <hr style="border:none;border-top:1px solid #2a2e33;margin:24px 0;" />
   *       <p style="color:#6b6660;font-size:13px;">Submission ID: ${data.id}<br/>Submitted: ${data.timestamp}</p>
   *     </div>
   *   `,
   * });
   *
   * ────────────────────────────────────────────────────────────── */

  // Placeholder logging when the API key is set but Resend is not yet imported
  console.log(
    `Email would be sent to: team@hedgestoneadvisors.com`
  );
  console.log(
    `Subject: New ${data.leadType} inquiry from ${data.name} (${data.email})`
  );
  console.log(`Submission ID: ${data.id} | Timestamp: ${data.timestamp}`);
}
