interface Env {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
  RESEND_API_KEY?: string;
  COMPANY_EMAIL?: string;
  FROM_EMAIL?: string;
}

interface ContactRequestBody {
  name?: string;
  email?: string;
  country?: string;
  serviceType?: string;
  message?: string;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

function buildAdminNotificationHtml(params: {
  name: string;
  email: string;
  country: string;
  serviceType: string;
  message: string;
  submittedAt: string;
}): string {
  const safeName = escapeHtml(params.name);
  const safeEmail = escapeHtml(params.email);
  const safeCountry = escapeHtml(params.country || "Not specified");
  const safeService = escapeHtml(params.serviceType || "General Inquiry");
  const safeMessage = escapeHtml(params.message).replace(/\n/g, "<br />");

  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:0;background-color:#f6f4ee;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0b1d33;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #e5e1d5;">
          <tr>
            <td style="background:#0b1d33;padding:24px 32px;border-bottom:3px solid #c5a052;">
              <table role="presentation" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="padding-right:18px;vertical-align:middle;">
                    <div style="background:#ffffff;border-radius:12px;padding:6px 8px;border:1.5px solid #c5a052;display:inline-block;">
                      <img src="https://acurafp.com/logo-tight.png" alt="acuraFP Logo" width="76" style="display:block;width:76px;height:auto;border:0;" />
                    </div>
                  </td>
                  <td style="vertical-align:middle;">
                    <div style="font-size:24px;font-weight:800;letter-spacing:-0.02em;color:#ffffff;line-height:1.1;">
                      acura<span style="color:#c5a052;">FP</span>
                    </div>
                    <div style="font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#d6b66f;margin-top:6px;">
                      New Client Inquiry · <a href="https://acurafp.com" style="color:#d6b66f;text-decoration:none;">ACURAFP.COM</a>
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <h2 style="margin:0 0 16px 0;font-size:20px;color:#0b1d33;">
                New Floor Plan Brief from ${safeName}
              </h2>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#fcfbf9;border:1px solid #ece8dd;border-radius:12px;margin-bottom:20px;">
                <tr>
                  <td style="padding:14px 18px;font-size:13px;border-bottom:1px solid #efede6;width:36%;color:#5c6d82;font-weight:600;">Client Name</td>
                  <td style="padding:14px 18px;font-size:14px;border-bottom:1px solid #efede6;color:#0b1d33;font-weight:700;">${safeName}</td>
                </tr>
                <tr>
                  <td style="padding:14px 18px;font-size:13px;border-bottom:1px solid #efede6;color:#5c6d82;font-weight:600;">Email Address</td>
                  <td style="padding:14px 18px;font-size:14px;border-bottom:1px solid #efede6;"><a href="mailto:${safeEmail}" style="color:#a6823a;font-weight:600;text-decoration:none;">${safeEmail}</a></td>
                </tr>
                <tr>
                  <td style="padding:14px 18px;font-size:13px;border-bottom:1px solid #efede6;color:#5c6d82;font-weight:600;">Property Market</td>
                  <td style="padding:14px 18px;font-size:14px;border-bottom:1px solid #efede6;color:#0b1d33;">${safeCountry}</td>
                </tr>
                <tr>
                  <td style="padding:14px 18px;font-size:13px;border-bottom:1px solid #efede6;color:#5c6d82;font-weight:600;">Requested Service</td>
                  <td style="padding:14px 18px;font-size:14px;border-bottom:1px solid #efede6;color:#0b1d33;">${safeService}</td>
                </tr>
                <tr>
                  <td style="padding:14px 18px;font-size:13px;color:#5c6d82;font-weight:600;">Submitted At</td>
                  <td style="padding:14px 18px;font-size:13px;color:#5c6d82;">${escapeHtml(params.submittedAt)}</td>
                </tr>
              </table>

              <div style="font-size:12px;text-transform:uppercase;letter-spacing:0.14em;color:#a6823a;font-weight:700;margin-bottom:8px;">
                Project Message
              </div>
              <div style="background:#f8f7f4;border-left:3px solid #c5a052;padding:16px 18px;border-radius:8px;font-size:14px;line-height:1.65;color:#27384d;">
                ${safeMessage}
              </div>

              <div style="margin-top:24px;">
                <a href="mailto:${safeEmail}?subject=${encodeURIComponent("Re: Your Floor Plan Inquiry | acuraFP")}" style="display:inline-block;background:#0b1d33;color:#ffffff;font-size:13px;font-weight:700;padding:12px 24px;border-radius:999px;text-decoration:none;">
                  Reply Directly to ${safeName}
                </a>
              </div>
            </td>
          </tr>
          <tr>
            <td style="background:#f8f7f4;padding:18px 32px;font-size:12px;color:#7d8da1;border-top:1px solid #ece8dd;">
              Sent automatically via acuraFP Studio Contact Desk · <a href="https://acurafp.com/admin/" style="color:#a6823a;text-decoration:none;">Open Admin Panel</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildClientThankYouHtml(params: {
  name: string;
  country: string;
  serviceType: string;
  message: string;
  replyEmail: string;
}): string {
  const safeName = escapeHtml(params.name);
  const safeService = escapeHtml(params.serviceType || "Floor Plan Services");
  const safeCountry = escapeHtml(params.country || "International");
  const safeMessage = escapeHtml(params.message).replace(/\n/g, "<br />");
  const safeReply = escapeHtml(params.replyEmail);

  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body style="margin:0;padding:0;background-color:#f6f4ee;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0b1d33;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #e5e1d5;">
          <tr>
            <td style="background:#0b1d33;padding:28px 32px;border-bottom:3px solid #c5a052;text-align:center;">
              <table role="presentation" cellspacing="0" cellpadding="0" align="center" style="margin:0 auto;">
                <tr>
                  <td style="background:#ffffff;border-radius:14px;padding:10px 14px;border:2px solid #c5a052;">
                    <img src="https://acurafp.com/logo-tight.png" alt="acuraFP Floor Plans" width="136" style="display:block;width:136px;height:auto;border:0;" />
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:34px 32px;">
              <h1 style="margin:0 0 14px 0;font-size:22px;color:#0b1d33;">
                Thank You for Contacting acuraFP, ${safeName}!
              </h1>
              <p style="margin:0 0 16px 0;font-size:15px;line-height:1.68;color:#42556b;">
                We have received your inquiry regarding <strong style="color:#0b1d33;">${safeService}</strong> (${safeCountry}). A member of our Colombo drafting studio, backed by <strong style="color:#0b1d33;">30+ years of architectural drafting experience</strong>, will review your brief and respond promptly.
              </p>

              <div style="background:#fcfbf9;border:1px solid #ece8dd;border-radius:12px;padding:18px 20px;margin:22px 0;">
                <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.15em;color:#a6823a;font-weight:700;margin-bottom:8px;">
                  Copy of Your Message
                </div>
                <div style="font-size:14px;line-height:1.6;color:#33455b;">
                  ${safeMessage}
                </div>
              </div>

              <p style="margin:0 0 22px 0;font-size:14px;line-height:1.65;color:#42556b;">
                Need to attach hand sketches, Matterport links, or agency brand guidelines right away? Please email them directly to <a href="mailto:${safeReply}" style="color:#a6823a;font-weight:600;text-decoration:none;">${safeReply}</a>. Please note that this confirmation was sent from an automated no-reply address.
              </p>

              <div style="text-align:center;margin-top:26px;">
                <a href="https://acurafp.com/portfolio/" style="display:inline-block;background:#c5a052;color:#0b1d33;font-size:13px;font-weight:800;padding:13px 28px;border-radius:999px;text-decoration:none;">
                  Explore Our Floor Plan Portfolio
                </a>
              </div>
            </td>
          </tr>
          <tr>
            <td style="background:#0b1d33;padding:22px 32px;text-align:center;color:#b2c1d4;font-size:12px;line-height:1.6;">
              <div style="color:#e7ca84;font-weight:700;margin-bottom:4px;">Your Space. Our Expertise. Perfectly Presented.</div>
              <div>acuraFP Floor Plans · Colombo, Sri Lanka · Serving UK, Australia, Canada, Spain &amp; Worldwide</div>
              <div style="margin-top:6px;">
                Call / WhatsApp: <a href="tel:+94716226472" style="color:#e7ca84;text-decoration:none;">+94 71 622 6472</a>
                &nbsp;·&nbsp;
                Call: <a href="tel:+94112970301" style="color:#e7ca84;text-decoration:none;">+94 11 297 0301</a>
              </div>
              <div style="margin-top:6px;"><a href="https://acurafp.com" style="color:#c5a052;text-decoration:none;">https://acurafp.com</a></div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

async function sendViaResend(
  apiKey: string,
  payload: {
    from: string;
    to: string[];
    reply_to?: string;
    subject: string;
    html: string;
  }
): Promise<{ ok: boolean; error?: string }> {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const text = await response.text().catch(() => "Unknown Resend error");
    return { ok: false, error: text };
  }

  return { ok: true };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // 0. Guard against browsers directly displaying raw Next.js RSC .txt payloads
    if (
      request.method === "GET" &&
      (url.pathname === "/index.txt" || url.pathname.endsWith("/index.txt"))
    ) {
      const accept = request.headers.get("Accept") || "";
      const isRscFetch =
        request.headers.get("RSC") === "1" ||
        url.searchParams.has("_rsc") ||
        !accept.includes("text/html");

      if (!isRscFetch) {
        const cleanPath =
          url.pathname === "/index.txt"
            ? "/"
            : url.pathname.replace(/\/index\.txt$/, "/");
        return Response.redirect(new URL(cleanPath, url.origin).toString(), 302);
      }
    }

    // 1. Live Email Service Configuration Check
    if (url.pathname === "/api/contact/status" && request.method === "GET") {
      const hasApiKey = Boolean(env.RESEND_API_KEY?.trim());
      const hasCompanyEmail = Boolean(env.COMPANY_EMAIL?.trim());
      return jsonResponse({
        configured: hasApiKey && hasCompanyEmail,
        hasApiKey,
        hasCompanyEmail,
        fromEmail: env.FROM_EMAIL?.trim() || "acuraFP Floor Plans <hello@acurafp.com>",
        provider: "Resend + Cloudflare Worker",
      });
    }

    // 2. Contact Us Submission -> Send Company Notification + Client Thank-You Auto-Reply
    if (url.pathname === "/api/contact" && request.method === "POST") {
      const apiKey = env.RESEND_API_KEY?.trim();
      const companyEmail = env.COMPANY_EMAIL?.trim();
      const fromEmail =
        env.FROM_EMAIL?.trim() || "acuraFP Floor Plans <hello@acurafp.com>";

      if (!apiKey || !companyEmail) {
        return jsonResponse(
          {
            ok: false,
            configured: false,
            error:
              "Resend email service is not configured yet in Cloudflare Worker Secrets.",
          },
          503
        );
      }

      let body: ContactRequestBody;
      try {
        body = (await request.json()) as ContactRequestBody;
      } catch {
        return jsonResponse({ ok: false, error: "Invalid request payload." }, 400);
      }

      const name = (body.name ?? "").trim();
      const email = (body.email ?? "").trim();
      const country = (body.country ?? "").trim() || "International";
      const serviceType = (body.serviceType ?? "").trim() || "Floor Plan Inquiry";
      const message = (body.message ?? "").trim();

      if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return jsonResponse(
          { ok: false, error: "Please provide a valid name, email, and message." },
          400
        );
      }

      const submittedAt = new Date().toLocaleString("en-GB", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Asia/Colombo",
      }) + " (SLT)";

      // Email #1: Send client's inquiry to acuraFP company inbox
      const adminRes = await sendViaResend(apiKey, {
        from: fromEmail,
        to: [companyEmail],
        reply_to: email,
        subject: `New Floor Plan Inquiry from ${name} (${country})`,
        html: buildAdminNotificationHtml({
          name,
          email,
          country,
          serviceType,
          message,
          submittedAt,
        }),
      });

      if (!adminRes.ok) {
        return jsonResponse(
          {
            ok: false,
            configured: true,
            adminSent: false,
            autoReplySent: false,
            error: adminRes.error || "Failed to send inquiry notification email.",
          },
          502
        );
      }

      // Email #2: Send automated branded Thank-You confirmation to the client
      const autoReplyRes = await sendViaResend(apiKey, {
        from: fromEmail,
        to: [email],
        reply_to: companyEmail,
        subject: "Thank you for contacting acuraFP Floor Plans!",
        html: buildClientThankYouHtml({
          name,
          country,
          serviceType,
          message,
          replyEmail: companyEmail,
        }),
      });

      return jsonResponse({
        ok: true,
        configured: true,
        adminSent: true,
        autoReplySent: autoReplyRes.ok,
      });
    }

    // 3. Fallback: serve static Next.js site assets from ./out
    return env.ASSETS.fetch(request);
  },
};
