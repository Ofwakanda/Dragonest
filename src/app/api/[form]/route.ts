import { NextResponse } from "next/server";

/**
 * Form intake endpoint for /api/tasker, /api/contact and /api/digest.
 * Re-validates everything server-side (never trust the client).
 * Sends real-time submission alerts to Telegram AND logs every submission to Google Sheets.
 */
const MAX_FILE = 10 * 1024 * 1024;
const TYPES = ["application/pdf", "image/png", "image/jpeg"];
const REQUIRED: Record<string, string[]> = {
  tasker: ["name", "email", "country", "timezone", "hours", "adult", "verification", "recording", "agree"],
  contact: ["name", "email", "topic", "message"],
  digest: ["email"],
};
// Fields that must never be submitted through forms.
const FORBIDDEN = /pass(word)?|otp|2fa_code|secret|card|ssn/i;

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

async function sendTelegramAlert(form: string, reference: string, fd: FormData, files: File[]) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return false;

  const titleMap: Record<string, string> = {
    tasker: "[TASKER] NEW TASKER APPLICATION",
    contact: "[CONTACT] NEW CONTACT MESSAGE",
    digest: "[NEWSLETTER] NEW SUBSCRIBER",
  };

  const title = titleMap[form] || "[SUBMISSION] NEW FORM SUBMISSION";
  const name = escapeHtml(String(fd.get("name") ?? "N/A").trim());
  const email = escapeHtml(String(fd.get("email") ?? "N/A").trim());
  const country = escapeHtml(String(fd.get("country") ?? "").trim());
  const telegram = escapeHtml(String(fd.get("telegram") ?? "").trim());
  const now = new Date().toUTCString();

  let body = `<b>${title}</b>\n`;
  body += `━━━━━━━━━━━━━━━━━━━━\n`;
  body += `• <b>Reference:</b> <code>${reference}</code>\n`;
  if (name !== "N/A") body += `• <b>Name:</b> ${name}\n`;
  body += `• <b>Email:</b> ${email}\n`;
  if (telegram) body += `• <b>Telegram:</b> ${telegram.startsWith("@") ? telegram : "@" + telegram}\n`;
  if (country) body += `• <b>Country:</b> ${country}\n`;

  if (form === "tasker") {
    body += `• <b>Timezone:</b> ${escapeHtml(String(fd.get("timezone") ?? "N/A"))}\n`;
    body += `• <b>Hours/Week:</b> ${escapeHtml(String(fd.get("hours") ?? "N/A"))}\n`;
  } else if (form === "contact") {
    body += `• <b>Topic:</b> ${escapeHtml(String(fd.get("topic") ?? "N/A"))}\n`;
    body += `• <b>Message:</b>\n${escapeHtml(String(fd.get("message") ?? "N/A"))}\n`;
  }

  if (files.length > 0) {
    const fileList = files.map((f) => escapeHtml(f.name)).join(", ");
    body += `• <b>Attachments (${files.length}):</b> ${fileList}\n`;
  }

  body += `━━━━━━━━━━━━━━━━━━━━\n`;
  body += `⏱️ <i>Submitted: ${now}</i>`;

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: body, parse_mode: "HTML" }),
      signal: AbortSignal.timeout(9000),
    });
    const result = await res.json().catch(() => null);
    return res.ok && result?.ok === true;
  } catch {
    // Never log the bot URL or credentials from a network error.
    return false;
  }
}

/**
 * Appends one row to the Middlemen Signups Google Sheet via a deployed Apps Script Web App.
 * Set GOOGLE_SHEETS_WEBHOOK_URL in Cloudflare env vars (and .env.local for local dev).
 * If the env var is absent the function returns silently — Telegram is still the primary alert.
 */
async function logToGoogleSheets(form: string, reference: string, fd: FormData, files: File[]) {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhookUrl) return; // Not configured yet — skip silently

  const payload = {
    timestamp:   new Date().toISOString(),
    reference,
    form,
    name:        String(fd.get("name")        ?? "").trim(),
    email:       String(fd.get("email")       ?? "").trim(),
    telegram:    String(fd.get("telegram")    ?? "").trim(),
    country:     String(fd.get("country")     ?? "").trim(),
    // Tasker fields
    timezone:    String(fd.get("timezone")    ?? "").trim(),
    hours:       String(fd.get("hours")       ?? "").trim(),
    // Contact fields
    topic:       String(fd.get("topic")       ?? "").trim(),
    message:     String(fd.get("message")     ?? "").trim(),
    // Newsletter
    attachments: files.length,
  };

  const res = await fetch(webhookUrl, {
    method:  "POST",
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.warn("Google Sheets webhook returned non-OK:", res.status, text);
  }
}

export async function POST(req: Request, { params }: { params: Promise<{ form: string }> }) {
  const { form } = await params;
  const required = REQUIRED[form];
  if (!Object.hasOwn(REQUIRED, form)) return NextResponse.json({ errors: { form: "Unknown form." } }, { status: 404 });

  let fd: FormData;
  try {
    fd = await req.formData();
  } catch {
    return NextResponse.json({ errors: { form: "We couldn't read that submission." } }, { status: 400 });
  }

  // Bot honeypot check: reject if hidden hp field is populated
  const hp = String(fd.get("hp_field") ?? "").trim();
  if (hp) {
    return NextResponse.json({ ok: true, reference: "PROCESSED" });
  }

  const errors: Record<string, string> = {};
  for (const key of fd.keys()) {
    if (FORBIDDEN.test(key)) {
      errors[key] = "For your security, don't send passwords, codes or card numbers through this form.";
    }
  }
  for (const key of required ?? []) {
    if (!String(fd.get(key) ?? "").trim()) {
      errors[key] = `Please complete “${key}”.`;
    }
  }
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  if (email && !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  const files = [...fd.getAll("files"), ...fd.getAll("cv")].filter(
    (f): f is File => f instanceof File && f.size > 0
  );
  if (files.length > 5) errors.files = "Upload 5 files or fewer.";
  for (const f of files) {
    if (!TYPES.includes(f.type)) errors.files = `“${f.name}” isn't a PDF, PNG or JPG.`;
    if (f.size > MAX_FILE) errors.files = `“${f.name}” is larger than 10 MB.`;
  }

  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });

  const prefix =
    { tasker: "TSK", contact: "MSG", digest: "DIG" }[
      form as "tasker" | "contact" | "digest"
    ] ?? "REF";
  const reference = `${prefix}-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  // Send the alert to the configured Telegram team inbox.
  await sendTelegramAlert(form, reference, fd, files);

  // Log to Google Sheets backup (fire-and-forget — never blocks the user response)
  logToGoogleSheets(form, reference, fd, files).catch((err) =>
    console.error("Google Sheets log failed:", err)
  );

  return NextResponse.json({ ok: true, reference });
}
