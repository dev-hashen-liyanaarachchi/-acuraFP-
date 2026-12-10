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
  error?: string;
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
 * Sends two EmailJS emails:
 * 1) Company notification email containing the client's name, email, market, service, and message.
 * 2) Automated Thank-You confirmation email directly to the client's email address.
 */
export async function sendContactEmails(
  payload: ContactEmailPayload
): Promise<EmailSendResult> {
  if (!isEmailJSConfigured()) {
    return {
      adminSent: false,
      autoReplySent: false,
      configured: false,
    };
  }

  try {
    // 1. Send client inquiry to acuraFP company inbox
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

    // 2. Send automated Thank-You message back to the client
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
    };
  } catch (err) {
    const errorMessage =
      err instanceof Error
        ? err.message
        : typeof err === "object" && err !== null && "text" in err
        ? String((err as { text: unknown }).text)
        : "Failed to dispatch email via EmailJS.";

    return {
      adminSent: false,
      autoReplySent: false,
      configured: true,
      error: errorMessage,
    };
  }
}
