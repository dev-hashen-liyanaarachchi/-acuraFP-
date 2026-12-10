import emailjs from "@emailjs/browser";

export interface ContactEmailPayload {
  name: string;
  email: string;
  country: string;
  serviceType: string;
  message: string;
}

export interface EmailSendResult {
  adminSent: boolean;
  autoReplySent: boolean;
  configured: boolean;
  provider?: "resend-worker" | "emailjs";
  error?: string;
}

export interface EmailServiceStatus {
  configured: boolean;
  provider: string;
  fromEmail?: string;
}

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "";
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "";
const ADMIN_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_ADMIN_TEMPLATE_ID ?? "";
const AUTOREPLY_TEMPLATE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID ?? "";
export const COMPANY_EMAIL =
  process.env.NEXT_PUBLIC_COMPANY_EMAIL || "hello@acurafp.com";

export function isEmailJSConfigured(): boolean {
  return Boolean(
    SERVICE_ID &&
      PUBLIC_KEY &&
      ADMIN_TEMPLATE_ID &&
      !SERVICE_ID.includes("your_") &&
      !PUBLIC_KEY.includes("your_")
  );
}

export function isAutoReplyConfigured(): boolean {
  return Boolean(
    isEmailJSConfigured() &&
      AUTOREPLY_TEMPLATE_ID &&
      !AUTOREPLY_TEMPLATE_ID.includes("your_")
  );
}

/**
 * Checks whether Cloudflare Worker + Resend (/api/contact/status) is live.
 */
export async function checkEmailServiceStatus(): Promise<EmailServiceStatus> {
  try {
    const res = await fetch("/api/contact/status", { cache: "no-store" });
    if (res.ok) {
      const data = (await res.json()) as {
        configured?: boolean;
        provider?: string;
        fromEmail?: string;
      };
      return {
        configured: Boolean(data.configured),
        provider: data.provider || "Resend + Cloudflare Worker",
        fromEmail: data.fromEmail,
      };
    }
  } catch {
    // Local dev without Cloudflare Worker falls through
  }

  if (isEmailJSConfigured()) {
    return {
      configured: true,
      provider: "EmailJS",
    };
  }

  return {
    configured: false,
    provider: "Resend + Cloudflare Worker",
  };
}

/**
 * Primary delivery: Cloudflare Worker `/api/contact` powered by Resend
 * (3,000 free emails/month, branded HTML Company Notification + Client Thank-You Auto-Reply).
 * Falls back to EmailJS only if running locally without the Cloudflare Worker and EmailJS keys are set.
 */
export async function sendContactEmails(
  payload: ContactEmailPayload
): Promise<EmailSendResult> {
  // 1. Try Cloudflare Worker + Resend API endpoint first
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (response.status !== 404) {
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        configured?: boolean;
        adminSent?: boolean;
        autoReplySent?: boolean;
        error?: string;
      };

      if (response.ok && data.ok) {
        return {
          adminSent: Boolean(data.adminSent),
          autoReplySent: Boolean(data.autoReplySent),
          configured: true,
          provider: "resend-worker",
        };
      }

      if (data.configured === false) {
        // Worker is running, waiting for RESEND_API_KEY + COMPANY_EMAIL secrets
        return {
          adminSent: false,
          autoReplySent: false,
          configured: false,
          provider: "resend-worker",
          error: data.error,
        };
      }

      return {
        adminSent: false,
        autoReplySent: false,
        configured: true,
        provider: "resend-worker",
        error: data.error || "Failed to send email via acuraFP mail service.",
      };
    }
  } catch {
    // Local `next dev` does not mount Cloudflare Worker /api/contact — fall through
  }

  // 2. Optional EmailJS fallback for local development
  if (!isEmailJSConfigured()) {
    return {
      adminSent: false,
      autoReplySent: false,
      configured: false,
    };
  }

  try {
    await emailjs.send(
      SERVICE_ID,
      ADMIN_TEMPLATE_ID,
      {
        from_name: payload.name,
        from_email: payload.email,
        reply_to: payload.email,
        to_email: COMPANY_EMAIL,
        country: payload.country || "Not specified",
        service_type: payload.serviceType || "General Inquiry",
        message: payload.message,
        submitted_at: new Date().toLocaleString("en-GB", {
          dateStyle: "medium",
          timeStyle: "short",
        }),
      },
      { publicKey: PUBLIC_KEY }
    );

    let autoReplySent = false;
    if (isAutoReplyConfigured()) {
      await emailjs.send(
        SERVICE_ID,
        AUTOREPLY_TEMPLATE_ID,
        {
          to_name: payload.name,
          to_email: payload.email,
          from_name: "acuraFP Floor Plans",
          company_email: COMPANY_EMAIL,
          service_type: payload.serviceType || "Floor Plan Services",
          client_message: payload.message,
          reply_to: COMPANY_EMAIL,
        },
        { publicKey: PUBLIC_KEY }
      );
      autoReplySent = true;
    }

    return {
      adminSent: true,
      autoReplySent,
      configured: true,
      provider: "emailjs",
    };
  } catch (err) {
    const errorMessage =
      err instanceof Error ? err.message : "Failed to dispatch email.";
    return {
      adminSent: false,
      autoReplySent: false,
      configured: true,
      provider: "emailjs",
      error: errorMessage,
    };
  }
}
