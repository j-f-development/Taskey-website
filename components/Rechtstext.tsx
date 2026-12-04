import Link from "next/link";
import type { LegalDocument, LegalKind, LegalVersion } from "@/lib/rechtstexte";

const HEADING_MAX = 120;
const HEADING_RE = /^(?:§\s*\S|\d+(?:\.\d+)*\.?\s+\S)/;

function formatDe(d: string | null): string {
  if (!d) return "";
  const date = new Date(d);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

type Block =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string };

function parseBody(body: string): Block[] {
  const lines = body.replace(/\r\n?/g, "\n").split("\n");
  const blocks: Block[] = [];
  let buf: string[] = [];
  const flush = () => {
    if (buf.length === 0) return;
    blocks.push({ type: "paragraph", text: buf.join("\n") });
    buf = [];
  };
  for (const raw of lines) {
    const trimmed = raw.trim();
    if (!trimmed) {
      flush();
      continue;
    }
    if (trimmed.length < HEADING_MAX && HEADING_RE.test(trimmed)) {
      flush();
      blocks.push({ type: "heading", text: trimmed });
      continue;
    }
    buf.push(raw);
  }
  flush();
  return blocks;
}

export default function Rechtstext({
  doc,
  kind,
  locale,
}: {
  doc: LegalDocument;
  kind: LegalKind;
  locale: "de" | "en" | "fr";
}) {
  const blocks = parseBody(doc.body);
  const localePrefix = locale === "de" ? "" : `/${locale}`;
  const basePath = `${localePrefix}/rechtliches/${kind}`;
  const isArchived = doc.status === "archived";
  const liveVersion =
    doc.versions.find((v) => v.status === "published") ?? null;

  return (
    <article className="rechtstext mx-auto max-w-[760px] px-4 py-16 md:py-24">
      {isArchived && (
        <aside
          role="status"
          className="mb-8 rounded-xl border border-amber-300 bg-amber-50 px-5 py-4 text-sm text-amber-900"
        >
          <strong className="mr-1 font-semibold">Hinweis:</strong>
          Dies ist eine frühere Fassung dieses Dokuments.
          {liveVersion ? (
            <>
              {" "}Die aktuell gültige Fassung finden Sie unter{" "}
              <Link href={basePath} className="font-semibold underline">
                {basePath}
              </Link>
              .
            </>
          ) : null}
        </aside>
      )}

      {locale !== "de" && (
        <aside
          role="status"
          className="mb-8 rounded-xl border border-slate-300 bg-slate-50 px-5 py-4 text-sm text-slate-700"
        >
          {locale === "en" ? (
            <>
              This document is only available in German. Only the German
              original is legally binding.
            </>
          ) : (
            <>
              Ce document n'est disponible qu'en allemand. Seule la version
              allemande fait foi.
            </>
          )}
        </aside>
      )}

      <header className="mb-10 border-b border-slate-200 pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
          {doc.kind_label}
        </p>
        <h1 className="mt-2 font-display text-[clamp(28px,3.4vw,42px)] font-semibold leading-[1.15] text-slate-900">
          {doc.title}
        </h1>
        <p className="mt-3 text-sm text-slate-600">
          Version <span className="font-semibold">{doc.version}</span>
          {doc.published_at ? (
            <> · veröffentlicht am {formatDe(doc.published_at)}</>
          ) : null}
          {isArchived && doc.archived_at ? (
            <> · archiviert am {formatDe(doc.archived_at)}</>
          ) : null}
        </p>
      </header>

      <div className="space-y-5 text-[16px] leading-[1.7] text-slate-800">
        {blocks.map((b, i) =>
          b.type === "heading" ? (
            <h2
              key={i}
              className="mt-10 font-display text-[22px] font-semibold leading-snug text-slate-900 first:mt-0 md:text-[24px]"
            >
              {b.text}
            </h2>
          ) : (
            <p key={i} className="whitespace-pre-wrap">
              {b.text}
            </p>
          ),
        )}
      </div>

      <footer className="mt-16 border-t border-slate-200 pt-8 text-sm text-slate-600">
        <p className="mb-4">
          Prüfsumme (SHA-256):{" "}
          <code className="break-all rounded bg-slate-100 px-2 py-0.5 font-mono text-[12px] text-slate-700">
            {doc.sha256}
          </code>
        </p>

        {doc.versions.length > 0 && (
          <>
            <h2 className="mb-3 text-base font-semibold text-slate-900">
              Alle Fassungen
            </h2>
            <ul className="space-y-1.5">
              {doc.versions.map((v: LegalVersion) => {
                const isCurrent = v.version === doc.version;
                const href = `${basePath}/${encodeURIComponent(v.version)}`;
                return (
                  <li key={v.version} className="flex flex-wrap gap-2">
                    <Link
                      href={href}
                      className={`font-medium underline-offset-2 hover:underline ${
                        isCurrent ? "text-slate-900" : "text-slate-700"
                      }`}
                    >
                      Version {v.version}
                    </Link>
                    <span className="text-slate-500">
                      {v.published_at ? formatDe(v.published_at) : ""}
                    </span>
                    {v.status === "published" ? (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                        gültig
                      </span>
                    ) : (
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                        archiviert
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </footer>
    </article>
  );
}
