"use client";

import Link from "@/components/LocaleLink";
import { CONTACT } from "@/lib/contact";
import { CtaSignup } from "../Cta";
import { DEMO_PATH, SHARE_URL } from "../links";
import { useCopy } from "../useCopy";
import { SHELL } from "../i18n/shell";
import Logo from "./Logo";
import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  const c = useCopy(SHELL);
  const L = c.footer.links;

  const resetCookies = () => {
    try {
      localStorage.removeItem("taskey-cookie-consent");
      localStorage.removeItem("taskey-cookie-consent-date");
    } catch {
      /* Speicher gesperrt: Banner erscheint ohnehin */
    }
    window.location.reload();
  };

  return (
    <footer className={styles.footer} aria-label={c.footer.label}>
      <div className={styles.card}>
        <div className={styles.brand}>
          <Link href="/" aria-label={c.nav.home} className={styles.logo}>
            <Logo height={24} />
          </Link>
          <p className={styles.claim}>{c.footer.claim}</p>
          <p className={styles.badges}>{c.footer.badges}</p>
          <CtaSignup position="footer" variant="primary" arrow />
        </div>

        <nav className={styles.cols} aria-label={c.footer.label}>
          <div>
            <h2>{c.footer.product}</h2>
            <ul>
              <li><Link href="/features">{L.features}</Link></li>
              <li><Link href="/pricing">{L.pricing}</Link></li>
              <li><Link href="/integrationen">{L.integrations}</Link></li>
              <li><Link href="/integrationen/datev">{L.datev}</Link></li>
              <li><a href={SHARE_URL} target="_blank" rel="noopener noreferrer">{L.share}</a></li>
            </ul>
          </div>
          <div>
            <h2>{c.footer.company}</h2>
            <ul>
              <li><Link href="/about">{L.about}</Link></li>
              <li><Link href={DEMO_PATH}>{L.demo}</Link></li>
              <li><Link href="/partnerschaften">{L.partners}</Link></li>
              <li><Link href="/kunden">{L.customers}</Link></li>
              <li><Link href="/support">{L.support}</Link></li>
              <li>
                <a
                  href="https://help.taskeyapp.com/hilfe"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {L.help}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2>{c.footer.resources}</h2>
            <ul>
              <li><Link href="/ratgeber">{L.guides}</Link></li>
              <li><Link href="/rechner">{L.calculators}</Link></li>
              <li><Link href="/news">{L.news}</Link></li>
              <li><Link href="/videos">{L.videos}</Link></li>
              <li><Link href="/google-kalender-sync">{L.calendar}</Link></li>
            </ul>
          </div>
          <div>
            <h2>{c.footer.legal}</h2>
            <ul>
              <li><Link href="/impressum">{L.imprint}</Link></li>
              <li><Link href="/datenschutz">{L.privacy}</Link></li>
              <li><Link href="/agb">{L.terms}</Link></li>
              <li><Link href="/datenschutz-app">{L.appPrivacy}</Link></li>
              <li>
                <button type="button" onClick={resetCookies}>
                  {L.cookies}
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h2>{c.footer.contact}</h2>
            <ul>
              <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li><a href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneIntl}</a></li>
              <li className={styles.address}>
                {CONTACT.legalName}
                <br />
                {CONTACT.street}
                <br />
                {CONTACT.postalCity}
              </li>
            </ul>
          </div>
        </nav>

        <div className={styles.bottom}>
          <span>
            © {new Date().getFullYear()} Taskey. {c.footer.rights}
          </span>
        </div>
      </div>

      <div className={styles.word} aria-hidden="true" />
    </footer>
  );
}
