import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

/* ==================================================================
   Anfrage „Erstgespräch buchen“ von /erstgespraech.
   Versand wie bei /api/send-partner-request (Gmail, SMTP_PASSWORD).
   Absender und Empfänger per Umgebungsvariable überschreibbar.
   [PRÜFEN: Empfänger der Anfragen bestätigen (ERSTGESPRAECH_MAIL_TO);
   Standard ist derselbe wie bei Partneranfragen]
   ================================================================== */

const MAIL_FROM = process.env.ERSTGESPRAECH_MAIL_FROM || "finolino9@gmail.com";
const MAIL_TO = process.env.ERSTGESPRAECH_MAIL_TO || "fynnschulzonline@gmail.com";

const SIZES = new Set([
  "unter 20", "20 bis 49", "50 bis 120", "mehr als 120",
  "under 20", "20 to 49", "50 to 120", "more than 120",
  "moins de 20", "20 à 49", "50 à 120", "plus de 120",
]);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^[+()\d][\d\s()/-]{5,}$/;

const esc = (v: string) =>
  v.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);
/** Zeilenumbrüche raus (Betreffzeile), trimmen, kürzen */
const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\r\n\t]+/g, " ").trim().slice(0, max) : "";

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  // Spam-Falle: echtes Formular lässt das Feld leer. Bots bekommen „ok“, es wird nichts gesendet.
  if (clean(body.website, 200)) return NextResponse.json({ success: true });

  const name = clean(body.name, 120);
  const company = clean(body.company, 160);
  const contact = clean(body.contact, 160);
  const size = clean(body.size, 40);
  const locale = clean(body.locale, 5) || "de";
  const page = clean(body.page, 200);

  if (!name || !company || !contact || !SIZES.has(size) || (!EMAIL.test(contact) && !PHONE.test(contact))) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  const isEmail = EMAIL.test(contact);
  const when = new Date().toLocaleString("de-DE", { timeZone: "Europe/Berlin" });
  const rows: [string, string][] = [
    ["Name", name],
    ["Firma", company],
    [isEmail ? "E-Mail" : "Telefon", contact],
    ["Mitarbeitende", size],
    ["Sprache", locale],
    ["Seite", page],
    ["Zeitpunkt", when],
  ];

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#10233c">
      <h2 style="margin:0 0 16px">Neue Anfrage: Erstgespräch</h2>
      <table style="border-collapse:collapse;width:100%">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:8px 12px;background:#f3f5f8;font-weight:bold;width:160px">${esc(k)}</td><td style="padding:8px 12px;border-bottom:1px solid #e3e7ed">${esc(v)}</td></tr>`,
          )
          .join("")}
      </table>
    </div>`;
  const text = `Neue Anfrage: Erstgespräch\n\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}`;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: MAIL_FROM, pass: process.env.SMTP_PASSWORD },
    });
    await transporter.sendMail({
      from: MAIL_FROM,
      to: MAIL_TO,
      replyTo: isEmail ? contact : undefined,
      subject: `Erstgespräch: ${company} (${size} Mitarbeitende)`,
      text,
      html,
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erstgespräch: Versand fehlgeschlagen", error);
    return NextResponse.json({ error: "send" }, { status: 500 });
  }
}
