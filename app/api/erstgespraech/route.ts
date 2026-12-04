import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RESEND_URL = "https://api.resend.com/emails";
const FROM = process.env.CONTACT_FROM || "Taskey <no-reply@mail.taskeyapp.com>";
const TO = (process.env.CONTACT_RECIPIENT || "info@taskeyapp.com")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^[+()\d][\d\s()/-]{5,}$/;

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function clip(s: unknown, max: number): string {
  if (typeof s !== "string") return "";
  const trimmed = s.trim();
  return trimmed.length > max ? trimmed.slice(0, max) : trimmed;
}

export async function POST(req: NextRequest) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return NextResponse.json(
      { error: "mail_not_configured" },
      { status: 500 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  // Honeypot – stiller Erfolg, damit Bots nicht lernen
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = clip(body.name, 120);
  const company = clip(body.company, 160);
  const contact = clip(body.contact, 160);
  const size = clip(body.size, 80);
  const locale = clip(body.locale, 8) || "de";
  const page = clip(body.page, 300);

  if (!name || !company || !contact || !size) {
    return NextResponse.json({ error: "missing_fields" }, { status: 400 });
  }
  if (!EMAIL.test(contact) && !PHONE.test(contact)) {
    return NextResponse.json({ error: "invalid_contact" }, { status: 400 });
  }

  const isEmail = EMAIL.test(contact);
  const contactLabel = isEmail ? "E-Mail" : "Telefon";
  const submittedAt = new Date().toLocaleString("de-DE", {
    timeZone: "Europe/Berlin"
  });

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:620px;margin:0 auto;color:#0b1220;">
      <h2 style="margin:0 0 16px;color:#0b1220;">Neue Erstgesprächs-Anfrage</h2>
      <div style="background:#f3f4f6;border-radius:10px;padding:18px 20px;margin:0 0 16px;">
        <p style="margin:6px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p style="margin:6px 0;"><strong>Unternehmen:</strong> ${escapeHtml(company)}</p>
        <p style="margin:6px 0;"><strong>${contactLabel}:</strong> ${escapeHtml(contact)}</p>
        <p style="margin:6px 0;"><strong>Größe:</strong> ${escapeHtml(size)}</p>
      </div>
      <div style="background:#eef2ff;border-left:4px solid #1e3a8a;border-radius:0 10px 10px 0;padding:14px 18px;margin:0 0 16px;">
        <p style="margin:4px 0;"><strong>Sprache:</strong> ${escapeHtml(locale)}</p>
        ${page ? `<p style="margin:4px 0;"><strong>Seite:</strong> ${escapeHtml(page)}</p>` : ""}
        <p style="margin:4px 0;"><strong>Zeitstempel:</strong> ${escapeHtml(submittedAt)}</p>
      </div>
      <p style="color:#6b7280;font-size:13px;">Diese E-Mail stammt vom Erstgesprächs-Formular auf taskeyapp.com.</p>
    </div>
  `.trim();

  const text = [
    "Neue Erstgesprächs-Anfrage",
    "",
    `Name: ${name}`,
    `Unternehmen: ${company}`,
    `${contactLabel}: ${contact}`,
    `Größe: ${size}`,
    "",
    `Sprache: ${locale}`,
    page ? `Seite: ${page}` : "",
    `Zeitstempel: ${submittedAt}`
  ]
    .filter(Boolean)
    .join("\n");

  const payload: Record<string, unknown> = {
    from: FROM,
    to: TO,
    subject: `Erstgespräch: ${company} (${name})`,
    html,
    text
  };
  if (isEmail) payload.reply_to = contact;

  try {
    const res = await fetch(RESEND_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error("[erstgespraech] resend error", res.status, detail.slice(0, 500));
      return NextResponse.json(
        { error: "send_failed" },
        { status: 502 }
      );
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[erstgespraech] network error", err);
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
}
