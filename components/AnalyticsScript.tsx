'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';
import { CONSENT_EVENT, hasAnalyticsConsent } from '@/lib/consent';

const GA_ID = 'G-33DLN9JZKY';
const CLARITY_ID = '100kgmty0pn';
/** 14 Monate, wie im Cookie-Banner und in der Datenschutzerklärung angegeben. */
const GA_COOKIE_SECONDS = 60 * 60 * 24 * 425;

/** Google Analytics und Clarity zählen nur die echte Website, nicht localhost und Vorschauen. */
function isLiveSite() {
  return /^(www\.)?taskeyapp\.com$/.test(window.location.hostname);
}

/** Entfernt die Cookies von Google Analytics und Clarity nach einem Widerruf. */
function clearAnalyticsCookies() {
  const names = document.cookie
    .split(';')
    .map((c) => c.split('=')[0].trim())
    .filter((n) => /^(_ga|_ga_.+|_clck|_clsk)$/.test(n));
  for (const name of names) {
    for (const domain of ['', '; domain=taskeyapp.com', `; domain=${window.location.hostname}`]) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
    }
  }
}

/**
 * Analytics wird ausschließlich dann geladen, wenn die Besucherin über den
 * Cookie-Banner der Kategorie "analytics" zugestimmt hat. Ohne Zustimmung
 * gelangt kein Request an Umami, analytics.taskeyapp.com, Google Analytics
 * oder Microsoft Clarity. Alle vier hängen am selben Schalter.
 * Der Banner (components/CookieConsent.tsx) sendet ein "taskey-cookie-consent-changed"
 * CustomEvent nach jedem Speichern, damit die Entscheidung sofort greift ohne Reload.
 * Seitenwechsel ohne Neuladen erkennen Google Analytics und Clarity selbst.
 */
export default function AnalyticsScript() {
  const [allowed, setAllowed] = useState(false);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const check = () => {
      const ok = hasAnalyticsConsent();
      if (!ok) clearAnalyticsCookies();
      setLive(isLiveSite());
      setAllowed(ok);
    };

    check();
    window.addEventListener('storage', check);
    window.addEventListener(CONSENT_EVENT, check);
    return () => {
      window.removeEventListener('storage', check);
      window.removeEventListener(CONSENT_EVENT, check);
    };
  }, []);

  if (!allowed) return null;

  return (
    <>
      <Script
        src="https://mission-control.vars-development.com/umami/script.js"
        data-website-id="15a75075-86a0-4e36-8cd2-7cd83d860d5c"
        strategy="afterInteractive"
      />
      {/* Taskey-eigene Auswertung: analytics.taskeyapp.com */}
      <Script
        src="https://analytics.taskeyapp.com/t.js"
        data-site="DDyPKtQYMnEe"
        strategy="afterInteractive"
      />
      {live && (
        <>
          {/* Google Analytics 4, ohne Werbefunktionen */}
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];
window.gtag=function(){window.dataLayer.push(arguments);};
gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
gtag('js',new Date());
gtag('config','${GA_ID}',{cookie_expires:${GA_COOKIE_SECONDS},allow_google_signals:false,allow_ad_personalization_signals:false});`}
          </Script>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          {/* Microsoft Clarity: Heatmaps und Sitzungsaufzeichnungen */}
          <Script id="clarity-init" strategy="afterInteractive">
            {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");
clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'granted'});`}
          </Script>
        </>
      )}
    </>
  );
}
