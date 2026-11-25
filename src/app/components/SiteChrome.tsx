import Link from "next/link";
import { SiteNavigation } from "./SiteNavigation";

function OliveBranch() {
  return (
    <svg aria-hidden="true" className="brand__branch" viewBox="0 0 64 18">
      <path d="M4 14C22 13 40 9 60 3" />
      <path d="M16 12 10 5m15 5-2-8m13 5 1-7m8 4 4-6" />
      <path d="M10 5c4 0 6 2 6 6m7-7c4 2 5 5 2 8m11-10c4 3 4 6 1 9m11-11c4 3 4 6 1 9" />
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <SiteNavigation />
        <Link aria-label="El Caserío de las Monjas, inicio" className="brand" href="/">
          <OliveBranch />
          <span className="brand__name">
            <span>El Caserío</span>
            <span>de las Monjas</span>
          </span>
          <span aria-hidden="true" className="brand__rule" />
        </Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <Link aria-label="El Caserío de las Monjas, inicio" className="brand brand--footer" href="/">
          <OliveBranch />
          <span className="brand__name">
            <span>El Caserío</span>
            <span>de las Monjas</span>
          </span>
        </Link>
        <p className="site-footer__phrase">
          Bar de tapas y restaurante<br />en Vélez-Málaga
        </p>
        <a
          aria-label="Visita El Caserío de las Monjas en Facebook"
          className="site-footer__social"
          href="https://m.facebook.com/El-Caserio-De-Las-Monjas-Velez-M%C3%A1laga-228068783874575/"
          rel="noopener noreferrer"
          target="_blank"
        >
          <svg aria-hidden="true" height="24" viewBox="0 0 24 24" width="24">
            <circle cx="12" cy="12" fill="currentColor" r="12" />
            <path
              d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.5-1.5h1.7V3.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2V10H7.5v3h2.7v8z"
              fill="var(--color-olive-deep)"
            />
          </svg>
        </a>
        <span className="site-footer__copyright">
          © {new Date().getFullYear()} El Caserío de las Monjas
        </span>
      </div>
    </footer>
  );
}
