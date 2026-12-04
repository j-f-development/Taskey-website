import type { Locale } from "@/lib/i18n-metadata";
import s from "./HomeKiApps.module.css";

type Copy = {
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  sub: string;
  ctaClaude: string;
  ctaGuide: string;
  note: {
    before: string;
    after: string;
  };
  claudeStatus: string;
  chatgptStatus: string;
  claudeConnected: string;
  srcLabel: string;
  chatTitle: string;
  q1: string;
  q2: string;
  a1Intro: string;
  cols: { who: string; site: string; since: string };
  rows: { who: string; site: string; since: string }[];
  okMsg: string;
  inputPlaceholder: string;
  points: { h: string; p: string }[];
};

const CP: Record<Locale, Copy> = {
  de: {
    eyebrow: "Neu in Pro und Business",
    titleLine1: "Ihr Betrieb.",
    titleLine2: "Jetzt im Chat.",
    sub: "Taskey verbindet sich mit Claude und ChatGPT. Fragen Sie, was in Ihrem Betrieb los ist, und lassen Sie Aufgaben direkt erledigen.",
    ctaClaude: "Mit Claude verbinden",
    ctaGuide: "Anleitung ansehen",
    note: {
      before: "ChatGPT: heute schon als eigener Connector mit ",
      after: ". Offizieller Eintrag folgt.",
    },
    claudeStatus: "Im Verzeichnis",
    chatgptStatus: "Eintrag folgt",
    claudeConnected: "Taskey verbunden",
    srcLabel: "Aus Taskey",
    chatTitle: "Claude",
    q1: "Wer ist gerade an welchem Objekt eingecheckt?",
    q2: "Genehmige Annas Urlaub für nächste Woche.",
    a1Intro: "Aktuell sind 3 Mitarbeitende im Einsatz:",
    cols: { who: "Mitarbeiter", site: "Objekt", since: "Seit" },
    rows: [
      { who: "Anna Weber", site: "Moselblick", since: "6:58" },
      { who: "Kemal Aydın", site: "Bürohaus Am Hafen", since: "7:12" },
      { who: "Lena Fuchs", site: "Praxis Dr. Klein", since: "7:30" },
    ],
    okMsg: "Urlaub von Anna Weber genehmigt: 7. bis 11. Dezember.",
    inputPlaceholder: "Welche Rechnungen sind überfällig?",
    points: [
      {
        h: "Fragen und erledigen",
        p: "Aufträge, Schichten, Urlaube, Zeiten, Rechnungen. Lesen oder direkt erledigen lassen.",
      },
      {
        h: "Ihre Rechte gelten",
        p: "Die KI sieht nur, was Ihre Rolle sieht. Sie wählen: nur lesen oder auch ändern.",
      },
      {
        h: "Sicher angebunden",
        p: "Anmeldung über Taskey, kein Passwort an die KI. Keine Chat-Inhalte gespeichert.",
      },
    ],
  },
  en: {
    eyebrow: "New in Pro and Business",
    titleLine1: "Your business.",
    titleLine2: "Now in chat.",
    sub: "Taskey connects to Claude and ChatGPT. Ask what is happening in your company and get things done right from the chat.",
    ctaClaude: "Connect with Claude",
    ctaGuide: "View guide",
    note: {
      before: "ChatGPT: already available as a custom connector via ",
      after: ". Official listing coming soon.",
    },
    claudeStatus: "In the directory",
    chatgptStatus: "Listing soon",
    claudeConnected: "Taskey connected",
    srcLabel: "From Taskey",
    chatTitle: "Claude",
    q1: "Who is checked in at which site right now?",
    q2: "Approve Anna's holiday for next week.",
    a1Intro: "Three staff members are currently on duty:",
    cols: { who: "Employee", site: "Site", since: "Since" },
    rows: [
      { who: "Anna Weber", site: "Moselblick", since: "6:58" },
      { who: "Kemal Aydın", site: "Office Am Hafen", since: "7:12" },
      { who: "Lena Fuchs", site: "Dr. Klein Practice", since: "7:30" },
    ],
    okMsg: "Anna Weber's holiday approved: 7 to 11 December.",
    inputPlaceholder: "Which invoices are overdue?",
    points: [
      {
        h: "Ask and act",
        p: "Jobs, shifts, holidays, times, invoices. Read or get them done directly.",
      },
      {
        h: "Your permissions apply",
        p: "The AI only sees what your role sees. You choose: read-only or write access.",
      },
      {
        h: "Securely connected",
        p: "Login via Taskey, no password handed to the AI. Chat contents are not stored.",
      },
    ],
  },
  fr: {
    eyebrow: "Nouveau dans Pro et Business",
    titleLine1: "Votre entreprise.",
    titleLine2: "Maintenant dans le chat.",
    sub: "Taskey se connecte à Claude et ChatGPT. Demandez ce qui se passe dans votre entreprise et faites exécuter les tâches directement.",
    ctaClaude: "Connecter Claude",
    ctaGuide: "Voir le guide",
    note: {
      before: "ChatGPT : déjà disponible comme connecteur personnalisé via ",
      after: ". Entrée officielle à venir.",
    },
    claudeStatus: "Dans l'annuaire",
    chatgptStatus: "Bientôt disponible",
    claudeConnected: "Taskey connecté",
    srcLabel: "Depuis Taskey",
    chatTitle: "Claude",
    q1: "Qui est actuellement enregistré sur quel site ?",
    q2: "Approuve les congés d'Anna pour la semaine prochaine.",
    a1Intro: "Trois collaborateurs sont actuellement en service :",
    cols: { who: "Collaborateur", site: "Site", since: "Depuis" },
    rows: [
      { who: "Anna Weber", site: "Moselblick", since: "6:58" },
      { who: "Kemal Aydın", site: "Bureau Am Hafen", since: "7:12" },
      { who: "Lena Fuchs", site: "Cabinet Dr. Klein", since: "7:30" },
    ],
    okMsg: "Congés d'Anna Weber approuvés : du 7 au 11 décembre.",
    inputPlaceholder: "Quelles factures sont en retard ?",
    points: [
      {
        h: "Demander et exécuter",
        p: "Missions, plannings, congés, temps, factures. Lire ou faire exécuter directement.",
      },
      {
        h: "Vos droits s'appliquent",
        p: "L'IA ne voit que ce que votre rôle voit. Vous choisissez : lecture seule ou modification.",
      },
      {
        h: "Connexion sécurisée",
        p: "Authentification via Taskey, aucun mot de passe transmis à l'IA. Aucun contenu de chat stocké.",
      },
    ],
  },
};

export default function HomeKiApps({ locale }: { locale: Locale }) {
  const c = CP[locale];
  return (
    <section className={s.sec} aria-labelledby="home-ki-apps">
      <div className={s.wrap}>
        <div className={s.card}>
          {/* Left column */}
          <div>
            <span className={s.eyebrow}>{c.eyebrow}</span>
            <h2 id="home-ki-apps" className={s.title}>
              {c.titleLine1}
              <br />
              {c.titleLine2}
            </h2>
            <p className={s.sub}>{c.sub}</p>

            <div className={s.btns}>
              <a
                className={`${s.btn} ${s.btnWhite}`}
                href="https://dashboard.taskeyapp.com/settings?section=ki-apps"
                target="_blank"
                rel="noopener noreferrer"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/ki/claude.svg" alt="" />
                {c.ctaClaude}
              </a>
              <a
                className={`${s.btn} ${s.btnGlass}`}
                href="https://dashboard.taskeyapp.com/ki-apps"
                target="_blank"
                rel="noopener noreferrer"
              >
                {c.ctaGuide}
              </a>
            </div>
            <p className={s.note}>
              {c.note.before}
              <code>dashboard.taskeyapp.com/mcp</code>
              {c.note.after}
            </p>
          </div>

          {/* Right column – connection graphic + chat preview */}
          <div className={s.right}>
            <div className={s.row}>
              <div className={s.node}>
                <div className={s.tile}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/brand/ki/claude.svg" alt="Claude" />
                </div>
                <span className={s.nm}>Claude</span>
                <span className={s.st}>{c.claudeStatus}</span>
              </div>
              <div className={s.wire} />
              <div className={s.node}>
                <div className={s.wm}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/brand/wordmark/taskey-wortmarke-navy.svg" alt="taskey" />
                </div>
              </div>
              <div className={s.wire} />
              <div className={s.node}>
                <div className={s.tile}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/brand/ki/chatgpt.svg" alt="ChatGPT" />
                </div>
                <span className={s.nm}>ChatGPT</span>
                <span className={s.st}>{c.chatgptStatus}</span>
              </div>
            </div>
            <div className={s.drop} style={{ height: 62, marginTop: -34 }} />

            <div className={s.chat} aria-label={`${c.chatTitle} × Taskey`}>
              <div className={s.head}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/ki/claude.svg" alt="" />
                {c.chatTitle}
                <span className={s.conn}>{c.claudeConnected}</span>
              </div>

              <div className={s.body}>
                <div className={s.me}>{c.q1}</div>

                <div className={s.ans}>
                  <span className={s.src}>
                    <i />
                    {c.srcLabel}
                  </span>
                  <br />
                  {c.a1Intro}
                  <table className={s.table}>
                    <tbody>
                      <tr>
                        <th>{c.cols.who}</th>
                        <th>{c.cols.site}</th>
                        <th>{c.cols.since}</th>
                      </tr>
                      {c.rows.map((r) => (
                        <tr key={r.who}>
                          <td>
                            <span className={s.d} />
                            {r.who}
                          </td>
                          <td>{r.site}</td>
                          <td>{r.since}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className={s.me}>{c.q2}</div>
                <div className={s.ok}>
                  <svg
                    width={18}
                    height={18}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#2E8B5E"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  >
                    <circle cx={12} cy={12} r={10} />
                    <path d="M7 12.5l3.5 3.5L17 9" />
                  </svg>
                  {c.okMsg}
                </div>
              </div>

              <div className={s.input}>
                {c.inputPlaceholder}
                <span className={s.inputSend}>
                  <svg
                    width={14}
                    height={14}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#fff"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  >
                    <path d="M12 19V5M5 12l7-7 7 7" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className={s.points}>
          {c.points.map((p, i) => (
            <div className={s.pt} key={p.h}>
              <span className={s.num}>{i + 1}</span>
              <h3>{p.h}</h3>
              <p>{p.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
