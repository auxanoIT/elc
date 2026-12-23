import {
  SITE_EMAIL,
  SITE_NAME,
  SITE_PHONE,
  SITE_URL,
  SITE_WHATSAPP,
} from "./site";
import type { QualificationResult } from "./brief";

export type EnquiryEmailPayload = {
  subject: string;
  html: string;
  text: string;
};

export type DynamicItem = {
  label: string;
  value: string;
};

export type AdminEnquiryEmailInput = {
  reference: string;
  qualification: QualificationResult;
  selectedServices: string;
  values: Record<string, string>;
  dynamicItems: DynamicItem[];
  submittedAt: string;
  isQuickBrief: boolean;
};

export type ClientConfirmationEmailInput = {
  reference: string;
  name: string;
  company: string;
  selectedServices: string;
  timeline: string;
  preference: string;
  callWindow?: string;
  replyEmail?: string;
};

const FONT_STACK =
  "'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const LOGO_URL = `${SITE_URL}/brand/nobizara-white.png`;
const DISPLAY_PHONE = "+234 816 079 9990";

export function escapeHtml(value: string): string {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function nl2br(value: string): string {
  return escapeHtml(value).replace(/\r?\n/g, "<br />");
}

function safeWebsiteUrl(raw: string): string | null {
  const clean = String(raw || "").trim();
  if (!clean) return null;
  const candidate = /^https?:\/\//i.test(clean) ? clean : `https://${clean}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

function firstNameOf(fullName: string): string {
  const clean = String(fullName || "").trim();
  if (!clean) return "there";
  return clean.split(/\s+/)[0] || "there";
}

function toWhatsAppHref(phone: string): string | null {
  const digits = String(phone || "").replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) return null;
  return `https://wa.me/${digits}`;
}

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Africa/Lagos",
    }).format(new Date(iso)) + " WAT";
  } catch {
    return iso;
  }
}

function detailCell(label: string, valueHtml: string, borderBottom = true): string {
  const border = borderBottom ? "border-bottom:1px solid #E8ECF2;" : "";
  return `<td width="50%" valign="top" style="padding:12px 16px 12px 0;${border}font-family:${FONT_STACK};">
    <div style="font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#64748B;margin-bottom:4px;">${escapeHtml(label)}</div>
    <div style="font-size:14px;line-height:1.45;color:#091122;font-weight:500;word-break:break-word;">${valueHtml}</div>
  </td>`;
}

function wrapEmailShell(title: string, preheader: string, bodyHtml: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <title>${escapeHtml(title)}</title>
  <style>
    @media only screen and (max-width: 600px) {
      .nbz-shell { width: 100% !important; border-radius: 0 !important; }
      .nbz-pad { padding-left: 22px !important; padding-right: 22px !important; }
      .nbz-stack { display: block !important; width: 100% !important; padding-right: 0 !important; }
      .nbz-btn { display: block !important; text-align: center !important; margin-bottom: 10px !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#F0F2F6;-webkit-font-smoothing:antialiased;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">${escapeHtml(preheader)}</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F0F2F6;padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" class="nbz-shell" width="620" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:620px;background-color:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E2E6EE;">
          ${bodyHtml}
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildAdminEnquiryEmail(
  input: AdminEnquiryEmailInput,
): EnquiryEmailPayload {
  const {
    reference,
    qualification,
    selectedServices,
    values,
    dynamicItems,
    submittedAt,
    isQuickBrief,
  } = input;

  const isPriority = qualification.tier.startsWith("Priority");
  const isQualified = qualification.tier.startsWith("Qualified");
  const tierTag = isPriority
    ? "PRIORITY"
    : isQualified
      ? "QUALIFIED"
      : "EXPLORATORY";
  const tierBg = isPriority ? "#FF6B35" : isQualified ? "#10B981" : "#64748B";
  const tierText = isPriority ? "#091122" : "#FFFFFF";

  const firstName = firstNameOf(values.name);
  const websiteHref = safeWebsiteUrl(values.website);
  const waHref = toWhatsAppHref(values.phone);
  const replyHref = `mailto:${encodeURIComponent(values.email)}?subject=${encodeURIComponent(`Re: Your Nobizara Project Brief (${reference})`)}`;

  const subject = `[${tierTag} · ${qualification.score}/100] ${reference} — ${values.company} · ${selectedServices.slice(0, 64)}`;
  const preheader = `${values.name} from ${values.company} requested ${selectedServices}. Score ${qualification.score}/100.`;

  const signalsHtml = qualification.signals.length
    ? `<div style="margin-top:10px;font-size:12px;line-height:1.5;color:#CBD5E1;">${qualification.signals
        .map((s) => escapeHtml(s))
        .join(" &nbsp;&middot;&nbsp; ")}</div>`
    : "";

  const scopeRowsHtml = dynamicItems.length
    ? `<tr>
        <td class="nbz-pad" style="padding:24px 32px 8px;">
          <div style="font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#FF6B35;margin-bottom:10px;">Service-Specific Scope</div>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F8FAFC;border:1px solid #E2E6EE;border-radius:10px;">
            ${dynamicItems
              .map((item, idx) => {
                const border =
                  idx < dynamicItems.length - 1
                    ? "border-bottom:1px solid #E8ECF2;"
                    : "";
                return `<tr>
                  <td style="padding:12px 16px;${border}font-family:${FONT_STACK};">
                    <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#64748B;margin-bottom:3px;">${escapeHtml(item.label)}</div>
                    <div style="font-size:14px;color:#091122;line-height:1.45;">${escapeHtml(item.value)}</div>
                  </td>
                </tr>`;
              })
              .join("")}
          </table>
        </td>
      </tr>`
    : "";

  const setupHtml = values.setup
    ? `<div style="margin-top:16px;">
        <div style="font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#64748B;margin-bottom:6px;">Current Tools / Extra Context</div>
        <div style="font-size:14px;line-height:1.6;color:#1E293B;">${nl2br(values.setup)}</div>
      </div>`
    : "";

  const websiteHtml = websiteHref
    ? `<a href="${escapeHtml(websiteHref)}" target="_blank" rel="noopener noreferrer" style="color:#AD3910;text-decoration:underline;">${escapeHtml(values.website)}</a>`
    : `<span style="color:#94A3B8;">Not provided</span>`;

  const phoneClean = values.phone && !values.phone.startsWith("Not provided");
  const phoneHtml = phoneClean
    ? `<a href="tel:${escapeHtml(values.phone.replace(/[^\d+]/g, ""))}" style="color:#091122;text-decoration:none;">${escapeHtml(values.phone)}</a>`
    : `<span style="color:#94A3B8;">${escapeHtml(values.phone || "Not provided")}</span>`;

  const budgetValue = values.budgetFunding
    ? `${escapeHtml(values.budget)}<div style="font-size:12px;color:#64748B;font-weight:400;margin-top:2px;">${escapeHtml(values.budgetFunding)}</div>`
    : escapeHtml(values.budget);

  const timelineValue = values.launchDriver
    ? `${escapeHtml(values.timeline)}<div style="font-size:12px;color:#64748B;font-weight:400;margin-top:2px;">Driver: ${escapeHtml(values.launchDriver)}</div>`
    : escapeHtml(values.timeline);

  const channelValue = values.callWindow
    ? `${escapeHtml(values.preference)}<div style="font-size:12px;color:#64748B;font-weight:400;margin-top:2px;">${escapeHtml(values.callWindow)}</div>`
    : escapeHtml(values.preference);

  const bodyHtml = `
    <!-- Brand Header -->
    <tr>
      <td class="nbz-pad" style="background-color:#091122;padding:24px 32px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
          <tr>
            <td valign="middle">
              <a href="${SITE_URL}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">
                <img src="${LOGO_URL}" alt="${SITE_NAME}" width="144" height="28" style="display:block;border:0;height:auto;max-width:144px;" />
              </a>
            </td>
            <td align="right" valign="middle" style="font-family:${FONT_STACK};">
              <span style="display:inline-block;padding:5px 11px;border-radius:999px;background-color:#15213A;border:1px solid #2A3A5C;color:#FFFFFF;font-size:12px;font-weight:600;letter-spacing:0.04em;">${escapeHtml(reference)}</span>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Qualification Summary Band -->
    <tr>
      <td class="nbz-pad" style="background-color:#0F1A30;padding:22px 32px 24px;border-top:1px solid #1E2D4A;font-family:${FONT_STACK};">
        <div style="font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#94A3B8;margin-bottom:8px;">${isQuickBrief ? "Quick Brief Enquiry" : "New Project Brief"} &middot; ${escapeHtml(formatDate(submittedAt))}</div>
        <h1 style="margin:0 0 12px;font-size:24px;line-height:1.25;letter-spacing:-0.025em;color:#FFFFFF;font-weight:700;">${escapeHtml(values.company)} <span style="font-weight:400;color:#94A3B8;">&mdash; ${escapeHtml(values.name)}</span></h1>
        <table role="presentation" cellspacing="0" cellpadding="0" border="0">
          <tr>
            <td style="padding-right:10px;">
              <span style="display:inline-block;padding:5px 11px;border-radius:999px;background-color:${tierBg};color:${tierText};font-size:11px;font-weight:700;letter-spacing:0.07em;text-transform:uppercase;">${tierTag}</span>
            </td>
            <td style="font-family:${FONT_STACK};font-size:14px;font-weight:600;color:#FFFFFF;">
              Lead Score: <span style="color:#FF6B35;">${qualification.score}/100</span>
            </td>
          </tr>
        </table>
        <p style="margin:12px 0 0;font-size:14px;line-height:1.5;color:#E2E8F0;">${escapeHtml(qualification.summary)}</p>
        ${signalsHtml}
      </td>
    </tr>

    <!-- Selected Services Highlight -->
    <tr>
      <td class="nbz-pad" style="padding:26px 32px 6px;font-family:${FONT_STACK};">
        <div style="background-color:#FFF5F1;border-left:4px solid #FF6B35;border-radius:8px;padding:14px 18px;">
          <div style="font-size:11px;font-weight:700;letter-spacing:0.09em;text-transform:uppercase;color:#AD3910;margin-bottom:4px;">Selected Services</div>
          <div style="font-size:16px;font-weight:700;color:#091122;line-height:1.4;">${escapeHtml(selectedServices)}</div>
        </div>
      </td>
    </tr>

    <!-- Core Details Grid -->
    <tr>
      <td class="nbz-pad" style="padding:18px 32px 6px;font-family:${FONT_STACK};">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
          <tr>
            ${detailCell("Contact", `${escapeHtml(values.name)}<div style="font-size:12px;color:#64748B;font-weight:400;margin-top:2px;">${escapeHtml(values.role)}</div>`)}
            ${detailCell("Decision Authority", escapeHtml(values.authority))}
          </tr>
          <tr>
            ${detailCell("Organisation", `${escapeHtml(values.company)}<div style="font-size:12px;color:#64748B;font-weight:400;margin-top:2px;">${escapeHtml(values.companySize)} &middot; ${escapeHtml(values.industry)}</div>`)}
            ${detailCell("Country / Website", `${escapeHtml(values.country)}<div style="font-size:12px;margin-top:2px;">${websiteHtml}</div>`)}
          </tr>
          <tr>
            ${detailCell("Estimated Budget", budgetValue)}
            ${detailCell("Target Timeline", timelineValue)}
          </tr>
          <tr>
            ${detailCell("Email", `<a href="mailto:${escapeHtml(values.email)}" style="color:#AD3910;text-decoration:none;">${escapeHtml(values.email)}</a>`)}
            ${detailCell("Phone", phoneHtml)}
          </tr>
          <tr>
            ${detailCell("Preferred Channel", channelValue, false)}
            ${detailCell("Target Audience", escapeHtml(values.audience), false)}
          </tr>
        </table>
      </td>
    </tr>

    <!-- Goals & Context -->
    <tr>
      <td class="nbz-pad" style="padding:20px 32px 4px;font-family:${FONT_STACK};">
        <div style="font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#FF6B35;margin-bottom:8px;">Project Goals &amp; Success Criteria</div>
        <div style="background-color:#F8FAFC;border:1px solid #E2E6EE;border-radius:10px;padding:16px 18px;font-size:14px;line-height:1.65;color:#091122;">
          ${nl2br(values.goals)}
          ${setupHtml}
        </div>
      </td>
    </tr>

    ${scopeRowsHtml}

    <!-- Action Buttons -->
    <tr>
      <td class="nbz-pad" style="padding:26px 32px 28px;font-family:${FONT_STACK};">
        <table role="presentation" cellspacing="0" cellpadding="0" border="0">
          <tr>
            <td style="padding-right:12px;">
              <a href="${replyHref}" class="nbz-btn" style="display:inline-block;padding:12px 22px;border-radius:999px;background-color:#FF6B35;color:#091122;font-size:14px;font-weight:700;text-decoration:none;">Reply to ${escapeHtml(firstName)}</a>
            </td>
            ${
              waHref
                ? `<td>
                    <a href="${escapeHtml(waHref)}" target="_blank" rel="noopener noreferrer" class="nbz-btn" style="display:inline-block;padding:12px 22px;border-radius:999px;background-color:#091122;color:#FFFFFF;font-size:14px;font-weight:600;text-decoration:none;">WhatsApp ${escapeHtml(firstName)}</a>
                  </td>`
                : ""
            }
          </tr>
        </table>
        ${
          values.source
            ? `<div style="margin-top:16px;font-size:12px;color:#64748B;">Source / Campaign: ${escapeHtml(values.source)}</div>`
            : ""
        }
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td class="nbz-pad" style="background-color:#F8FAFC;border-top:1px solid #E2E6EE;padding:16px 32px;font-family:${FONT_STACK};font-size:12px;color:#64748B;line-height:1.5;">
        Internal project brief delivered by <strong style="color:#091122;">${SITE_NAME}</strong> (${escapeHtml(SITE_URL)}). Replying directly reaches <a href="mailto:${escapeHtml(values.email)}" style="color:#AD3910;text-decoration:none;">${escapeHtml(values.email)}</a>.
      </td>
    </tr>
  `;

  const html = wrapEmailShell(subject, preheader, bodyHtml);

  const textLines = [
    `NOBIZARA — ${isQuickBrief ? "QUICK BRIEF" : "NEW PROJECT BRIEF"}`,
    `REFERENCE: ${reference}`,
    `SUBMITTED: ${formatDate(submittedAt)}`,
    `LEAD SCORE: ${qualification.score}/100 (${qualification.tier})`,
    `ASSESSMENT: ${qualification.summary}`,
    `SIGNALS: ${qualification.signals.join(" · ")}`,
    "----------------------------------------",
    `Selected Services: ${selectedServices}`,
    `Contact: ${values.name} (${values.role})`,
    `Authority: ${values.authority}`,
    `Organisation: ${values.company} (${values.companySize})`,
    `Industry: ${values.industry}`,
    `Country: ${values.country}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone || "Not provided"}`,
    `Website: ${values.website || "Not provided"}`,
    `Budget: ${values.budget}${values.budgetFunding ? " — " + values.budgetFunding : ""}`,
    `Timeline: ${values.timeline}${values.launchDriver ? " — " + values.launchDriver : ""}`,
    `Preferred Channel: ${values.preference}${values.callWindow ? " (" + values.callWindow + ")" : ""}`,
    `Target Audience: ${values.audience}`,
    "",
    "PROJECT GOALS:",
    values.goals,
    ...(values.setup ? ["", "CURRENT TOOLS / CONTEXT:", values.setup] : []),
    ...(dynamicItems.length
      ? [
          "",
          "SERVICE-SPECIFIC SCOPE:",
          ...dynamicItems.map((i) => `- ${i.label}: ${i.value}`),
        ]
      : []),
    ...(values.source ? ["", `Source: ${values.source}`] : []),
  ];

  return { subject, html, text: textLines.join("\n") };
}

export function buildClientConfirmationEmail(
  input: ClientConfirmationEmailInput,
): EnquiryEmailPayload {
  const {
    reference,
    name,
    company,
    selectedServices,
    timeline,
    preference,
    callWindow,
    replyEmail = SITE_EMAIL,
  } = input;

  const firstName = firstNameOf(name);
  const subject = `We’ve received your project brief (${reference}) — ${SITE_NAME}`;
  const preheader = `Thank you, ${firstName}. Your brief for ${company} is with our senior team.`;

  const channelLine = callWindow
    ? `${preference} · ${callWindow}`
    : preference;

  const bodyHtml = `
    <!-- Brand Header -->
    <tr>
      <td class="nbz-pad" style="background-color:#091122;padding:28px 36px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
          <tr>
            <td valign="middle">
              <a href="${SITE_URL}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">
                <img src="${LOGO_URL}" alt="${SITE_NAME}" width="152" height="30" style="display:block;border:0;height:auto;max-width:152px;" />
              </a>
            </td>
            <td align="right" valign="middle" style="font-family:${FONT_STACK};">
              <span style="display:inline-block;padding:5px 11px;border-radius:999px;background-color:#15213A;border:1px solid #2A3A5C;color:#E2E8F0;font-size:12px;font-weight:600;letter-spacing:0.04em;">Ref: ${escapeHtml(reference)}</span>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Editorial Hero -->
    <tr>
      <td class="nbz-pad" style="padding:36px 36px 20px;font-family:${FONT_STACK};">
        <div style="width:42px;height:3px;background-color:#FF6B35;margin-bottom:20px;border-radius:2px;"></div>
        <h1 style="margin:0 0 14px;font-size:28px;line-height:1.2;letter-spacing:-0.03em;color:#091122;font-weight:700;">We’ve received your brief, ${escapeHtml(firstName)}.</h1>
        <p style="margin:0 0 14px;font-size:16px;line-height:1.65;color:#334155;">
          Thank you for reaching out to <strong style="color:#091122;">${SITE_NAME}</strong> on behalf of <strong style="color:#091122;">${escapeHtml(company)}</strong>. Your project brief for <strong style="color:#091122;">${escapeHtml(selectedServices)}</strong> has been logged and assigned to the right senior lead for review.
        </p>
        <p style="margin:0;font-size:15px;line-height:1.65;color:#526077;">
          We read every submission carefully before reaching out, so our first conversation focuses on real solutions rather than generic discovery questions.
        </p>
      </td>
    </tr>

    <!-- Brief Summary Card -->
    <tr>
      <td class="nbz-pad" style="padding:8px 36px 26px;font-family:${FONT_STACK};">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F6F7FA;border:1px solid #E4E7EE;border-radius:12px;">
          <tr>
            <td style="padding:18px 22px 10px;">
              <div style="font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#64748B;">Your Brief Summary</div>
            </td>
          </tr>
          <tr>
            <td style="padding:0 22px 18px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="padding:7px 14px 7px 0;border-bottom:1px solid #E6E9F0;font-size:13px;color:#64748B;width:38%;vertical-align:top;">Reference</td>
                  <td style="padding:7px 0;border-bottom:1px solid #E6E9F0;font-size:14px;color:#091122;font-weight:600;">${escapeHtml(reference)}</td>
                </tr>
                <tr>
                  <td style="padding:7px 14px 7px 0;border-bottom:1px solid #E6E9F0;font-size:13px;color:#64748B;vertical-align:top;">Organisation</td>
                  <td style="padding:7px 0;border-bottom:1px solid #E6E9F0;font-size:14px;color:#091122;font-weight:500;">${escapeHtml(company)}</td>
                </tr>
                <tr>
                  <td style="padding:7px 14px 7px 0;border-bottom:1px solid #E6E9F0;font-size:13px;color:#64748B;vertical-align:top;">Selected Services</td>
                  <td style="padding:7px 0;border-bottom:1px solid #E6E9F0;font-size:14px;color:#091122;font-weight:500;">${escapeHtml(selectedServices)}</td>
                </tr>
                <tr>
                  <td style="padding:7px 14px 7px 0;border-bottom:1px solid #E6E9F0;font-size:13px;color:#64748B;vertical-align:top;">Target Timeline</td>
                  <td style="padding:7px 0;border-bottom:1px solid #E6E9F0;font-size:14px;color:#091122;font-weight:500;">${escapeHtml(timeline)}</td>
                </tr>
                <tr>
                  <td style="padding:7px 14px 0 0;font-size:13px;color:#64748B;vertical-align:top;">Preferred Channel</td>
                  <td style="padding:7px 0 0;font-size:14px;color:#091122;font-weight:500;">${escapeHtml(channelLine)}</td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- What Happens Next -->
    <tr>
      <td class="nbz-pad" style="padding:0 36px 28px;font-family:${FONT_STACK};">
        <div style="font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#FF6B35;margin-bottom:14px;">What Happens Next</div>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
          <tr>
            <td width="34" valign="top" style="padding:0 0 14px;font-size:14px;font-weight:700;color:#FF6B35;">01</td>
            <td valign="top" style="padding:0 0 14px;">
              <div style="font-size:15px;font-weight:700;color:#091122;margin-bottom:2px;">Immediate senior review</div>
              <div style="font-size:14px;line-height:1.55;color:#526077;">The relevant strategy, design, AI, or engineering lead is reviewing your brief and business goals right away.</div>
            </td>
          </tr>
          <tr>
            <td width="34" valign="top" style="padding:0 0 14px;font-size:14px;font-weight:700;color:#FF6B35;">02</td>
            <td valign="top" style="padding:0 0 14px;">
              <div style="font-size:15px;font-weight:700;color:#091122;margin-bottom:2px;">Prompt first conversation</div>
              <div style="font-size:14px;line-height:1.55;color:#526077;">We’ll reach out promptly via ${escapeHtml(channelLine)} with clear questions and next steps.</div>
            </td>
          </tr>
          <tr>
            <td width="34" valign="top" style="padding:0;font-size:14px;font-weight:700;color:#FF6B35;">03</td>
            <td valign="top" style="padding:0;">
              <div style="font-size:15px;font-weight:700;color:#091122;margin-bottom:2px;">Tailored scope &amp; proposal</div>
              <div style="font-size:14px;line-height:1.55;color:#526077;">Once aligned, we prepare a structured roadmap, delivery timeline, and investment estimate.</div>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Direct Fast-Track CTA -->
    <tr>
      <td class="nbz-pad" style="padding:0 36px 32px;font-family:${FONT_STACK};">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#091122;border-radius:12px;">
          <tr>
            <td style="padding:24px 26px;">
              <div style="font-size:16px;font-weight:700;color:#FFFFFF;margin-bottom:6px;">Need to share extra context or speak sooner?</div>
              <div style="font-size:14px;line-height:1.55;color:#CBD5E1;margin-bottom:18px;">
                Reply directly to this email or message us on WhatsApp with reference <strong style="color:#FFFFFF;">${escapeHtml(reference)}</strong>.
              </div>
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%">
                <tr>
                  <td class="nbz-stack" style="padding-right:16px;padding-bottom:6px;white-space:nowrap;">
                    <a href="${SITE_WHATSAPP}" target="_blank" rel="noopener noreferrer" class="nbz-btn" style="display:inline-block;padding:11px 22px;border-radius:999px;background-color:#FF6B35;color:#091122;font-size:14px;font-weight:700;text-decoration:none;white-space:nowrap;">Chat on WhatsApp</a>
                  </td>
                  <td class="nbz-stack" style="padding-bottom:6px;font-size:13px;color:#CBD5E1;width:100%;">
                    Or call <a href="tel:${SITE_PHONE}" style="color:#FFFFFF;font-weight:600;text-decoration:none;white-space:nowrap;">${DISPLAY_PHONE}</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- Brand Footer -->
    <tr>
      <td class="nbz-pad" style="background-color:#F8FAFC;border-top:1px solid #E4E7EE;padding:22px 36px;font-family:${FONT_STACK};">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
          <tr>
            <td style="font-size:13px;line-height:1.55;color:#526077;">
              <strong style="color:#091122;">${SITE_NAME}</strong> &mdash; Creative AI &amp; Digital Technology Agency<br />
              Nigeria (WAT) &middot; <a href="mailto:${escapeHtml(replyEmail)}" style="color:#AD3910;text-decoration:none;">${escapeHtml(replyEmail)}</a>
            </td>
          </tr>
          <tr>
            <td style="padding-top:12px;font-size:13px;">
              <a href="${SITE_URL}/work" target="_blank" rel="noopener noreferrer" style="color:#091122;font-weight:600;text-decoration:none;margin-right:18px;">Explore Our Work</a>
              <a href="${SITE_URL}" target="_blank" rel="noopener noreferrer" style="color:#64748B;text-decoration:none;">nobizara.com</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  `;

  const html = wrapEmailShell(subject, preheader, bodyHtml);

  const text = [
    `Hi ${firstName},`,
    "",
    `Thank you for reaching out to ${SITE_NAME} on behalf of ${company}.`,
    `We've received your project brief for ${selectedServices} (Ref: ${reference}) and routed it to the right senior lead for review.`,
    "",
    "YOUR BRIEF SUMMARY",
    `- Reference: ${reference}`,
    `- Organisation: ${company}`,
    `- Selected Services: ${selectedServices}`,
    `- Target Timeline: ${timeline}`,
    `- Preferred Channel: ${channelLine}`,
    "",
    "WHAT HAPPENS NEXT",
    "01. Immediate senior review — the relevant strategy, design, AI, or engineering lead is reviewing your brief and business goals right away.",
    `02. Prompt first conversation — we'll reach out promptly via ${channelLine} with clear questions and next steps.`,
    "03. Tailored scope & proposal — we prepare a structured roadmap, timeline, and investment estimate.",
    "",
    "Need to share additional context or speak sooner?",
    `- Reply directly to this email (${replyEmail})`,
    `- WhatsApp: ${SITE_WHATSAPP}`,
    `- Phone: ${DISPLAY_PHONE}`,
    "",
    `Warm regards,`,
    `The ${SITE_NAME} Team`,
    `${SITE_URL}`,
    `${SITE_URL}/work`,
  ].join("\n");

  return { subject, html, text };
}
