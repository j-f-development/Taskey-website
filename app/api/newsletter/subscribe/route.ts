import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ResendCreateContactOk = { id?: string };
type ResendError = { name?: string; message?: string; statusCode?: number };

export async function POST(req: NextRequest) {
  const apiKey = process.env.RESEND_API_KEY;
  const audienceId = process.env.RESEND_AUDIENCE_ID;

  if (!apiKey || !audienceId) {
    return NextResponse.json(
      { error: "newsletter_not_configured" },
      { status: 500 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: Bots füllen das Feld "website" aus → stiller Erfolg
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const emailRaw = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!EMAIL.test(emailRaw)) {
    return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  }

  const source = typeof body.source === "string" ? body.source.slice(0, 80) : null;
  const sourceLabel =
    typeof body.source_label === "string" ? body.source_label.slice(0, 120) : null;

  try {
    const res = await fetch(
      `https://api.resend.com/audiences/${audienceId}/contacts`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: emailRaw,
          unsubscribed: false
        })
      }
    );

    if (res.ok) {
      const data = (await res.json().catch(() => ({}))) as ResendCreateContactOk;
      console.log(
        "[newsletter] subscribed",
        emailRaw,
        "id=",
        data.id ?? "?",
        "source=",
        source,
        sourceLabel
      );
      return NextResponse.json({ ok: true });
    }

    // 422 = bereits in Audience → für den Nutzer ist das Erfolg (er ist schon drin).
    if (res.status === 422) {
      console.log("[newsletter] already subscribed", emailRaw);
      return NextResponse.json({ ok: true });
    }

    const err = (await res.json().catch(() => ({}))) as ResendError;
    console.error(
      "[newsletter] resend error",
      res.status,
      err.message ?? JSON.stringify(err).slice(0, 300)
    );
    return NextResponse.json({ error: "subscribe_failed" }, { status: 502 });
  } catch (err) {
    console.error("[newsletter] network error", err);
    return NextResponse.json({ error: "subscribe_failed" }, { status: 502 });
  }
}
