import type { ReactNode } from "react";
import Link from "next/link";

export type LegalSection = { id: string; title: string; body: ReactNode };

/** Plain, readable layout for policy pages: title block, contents list, numbered sections. */
export function LegalPage({
  kicker,
  title,
  updated,
  intro,
  sections
}: {
  kicker: string;
  title: string;
  updated: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <div className="page-enter">
      <header className="legal-head">
        <div className="wrap">
          <p className="eyebrow"><span className="dot" /><span>{kicker}</span></p>
          <h1>{title}</h1>
          <p className="legal-updated">Last updated {updated}</p>
          <div className="legal-intro">{intro}</div>
        </div>
      </header>
      <section className="legal-body">
        <div className="wrap legal-grid">
          <nav className="legal-toc" aria-label="On this page">
            <p className="legal-toc-h">On this page</p>
            <ol>
              {sections.map((s) => (
                <li key={s.id}><a href={"#" + s.id}>{s.title}</a></li>
              ))}
            </ol>
          </nav>
          <div className="legal-prose">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="legal-sec">
                <h2><span className="legal-n">{i + 1}</span>{s.title}</h2>
                {s.body}
              </section>
            ))}
            <p className="legal-end">
              See also our <Link href="/privacy">Privacy Policy</Link> and <Link href="/terms">Terms of Use</Link>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
