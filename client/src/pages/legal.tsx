import { useEffect } from "react";
import Frame from "@/components/landing/frame";
import { SITE } from "@/lib/site";
import "@/landing.css";

/** Points out an empty value in lib/site.ts during development. Visitors never see it. */
function Gap({ children }: { children: string }) {
  return import.meta.env.DEV ? <mark className="is-gap">[{children}]</mark> : null;
}

const Mail = () => <a href={`mailto:${SITE.email}`}>{SITE.email}</a>;

export function Imprint() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);
  return (
    <Frame>
      <article className="oh-legal" lang="de">
        <h1>Impressum</h1>
        <p>Informationen nach § 5 E-Commerce-Gesetz und Offenlegung nach § 25 Mediengesetz</p>
        <h2>Betreiber und Medieninhaber</h2>
        <p>
          {SITE.operator}
          <br />
          {SITE.address ? <>{SITE.address}<br /></> : <Gap>Geschäftsadresse fehlt, siehe client/src/lib/site.ts</Gap>}
          Österreich
        </p>
        <h2>Kontakt</h2>
        <p>
          <Mail />
          {SITE.phone && (<><br />{SITE.phone}</>)}
        </p>
        <h2>Gegenstand</h2>
        <p>Entwicklung und Betrieb der Plattform Opening Hours zur kurzzeitigen Nutzung leerstehender Geschäftslokale.</p>
      </article>
    </Frame>
  );
}

export function Privacy() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);
  return (
    <Frame>
      <article className="oh-legal" lang="de">
        <h1>Datenschutz</h1>
        <h2>Verantwortlich</h2>
        <p>
          {SITE.operator}, {SITE.address ? `${SITE.address}, ` : <Gap>Geschäftsadresse fehlt</Gap>}<Mail />
        </p>
        <h2>Formulare</h2>
        <p>
          Wenn Sie uns über ein Formular schreiben, speichern wir die Angaben, die Sie eintragen, die gewählte Sprache und den
          Zeitpunkt. Wir verwenden sie, um zu antworten und ein mögliches Gespräch, eine Einladung oder eine Buchung
          vorzubereiten (Art. 6 Abs. 1 lit. b und f DSGVO). Wir geben sie nicht zu Werbezwecken weiter und löschen sie, sobald
          die Anfrage erledigt ist und keine Aufbewahrungspflicht besteht.
        </p>
        <h2>Konto auf der Plattform</h2>
        <p>
          Wenn Sie ein Konto anlegen, speichern wir Ihre E-Mail-Adresse, Ihren Namen, falls angegeben, und Ihr Passwort in
          verschlüsselter Form. Nach dem Anmelden setzen wir ein technisch notwendiges Cookie, das nach einer Woche abläuft.
        </p>
        <h2>Spracheinstellung</h2>
        <p>Ihre Sprachwahl wird nur in Ihrem Browser gespeichert. Wir verwenden keine Analyse- oder Werbecookies.</p>
        <h2>Karte</h2>
        <p>
          Die Raumsuche lädt Kartenmaterial von OpenStreetMap und Programmcode von unpkg.com. Dabei wird Ihre IP-Adresse an
          diese Anbieter übertragen. Die Startseite lädt nichts von Dritten.
        </p>
        <h2>Hosting</h2>
        <p>
          {SITE.hosting ? `Server und Datenbank betreibt für uns ${SITE.hosting}.` : "Server und Datenbank liegen bei Hosting-Anbietern, die in unserem Auftrag arbeiten."}{" "}
          {!SITE.hosting && <Gap>Hosting-Anbieter fehlt</Gap>} Beim Aufruf der
          Website verarbeitet der Server technisch notwendige Daten wie Ihre IP-Adresse.
        </p>
        <h2>Ihre Rechte</h2>
        <p>
          Sie können Auskunft, Berichtigung, Löschung, Einschränkung und Übertragung Ihrer Daten verlangen und der
          Verarbeitung widersprechen. Schreiben Sie dazu an <Mail />. Beschwerden nimmt die Österreichische
          Datenschutzbehörde entgegen, <a href="https://dsb.gv.at">dsb.gv.at</a>.
        </p>
      </article>
    </Frame>
  );
}
