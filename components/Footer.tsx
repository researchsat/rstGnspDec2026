import Link from "next/link";
import { CONTACT } from "@/lib/data";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-lockup">
              <Link href="/" aria-label="ResearchSat home" className="footer-logo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/logo-stacked-ivory.svg" alt="ResearchSat" width={176} height={86} />
              </Link>
              <p className="footer-tag">
                Space research <span aria-hidden="true">|</span> Microgravity R&amp;D <span aria-hidden="true">|</span> Australia
              </p>
            </div>
            <p className="footer-blurb">Ground screening with MagRise. Orbital experiments with ADI-Lab.</p>
          </div>
          <div>
            <p className="footer-h">Science</p>
            <ul className="footer-list">
              <li><Link href="/why-space">Why Space</Link></li>
              <li><Link href="/evidence">Evidence</Link></li>
              <li><Link href="/roi">ROI &amp; Go/No-Go</Link></li>
              <li><Link href="/references">References</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <p className="footer-h">Services</p>
            <ul className="footer-list">
              <li><Link href="/how-it-works">How It Works</Link></li>
              <li><Link href="/applications">Applications</Link></li>
              <li><Link href="/first-mission">First Mission</Link></li>
            </ul>
          </div>
          <div>
            <p className="footer-h">Company</p>
            <ul className="footer-list">
              <li><Link href="/about">About</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><a href={"mailto:" + CONTACT.email}>{CONTACT.email}</a></li>
              <li><a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            </ul>
            <address className="footer-addr">
              {CONTACT.street}<br />
              {CONTACT.locality}
            </address>
          </div>
        </div>
        <div className="footer-line">
          <span>
            {CONTACT.legalName} · ABN {CONTACT.abn}
          </span>
          <span className="footer-legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <span>© {new Date().getFullYear()} {CONTACT.legalName}</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
