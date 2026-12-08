"use client";

import { useState } from "react";
import { FAQ_GROUPS } from "@/lib/faq";
import { Accordion } from "./Accordion";
import { CTABand } from "./CTABand";
import { Masthead } from "./Masthead";

export function FaqClient() {
  const [query, setQuery] = useState("");

  const all = FAQ_GROUPS.flatMap((g) => g.items.map((i) => ({ ...i, group: g.title })));
  const hits = query.trim().length > 1 ? all.filter((i) => (i.q + " " + i.a).toLowerCase().includes(query.toLowerCase())) : null;

  return (
    <div className="page-enter">
      <Masthead
        kicker="Science, cost, data and timelines"
        title="Straight answers."
        lede="Why microgravity matters, how MagRise and ADI-Lab work, what the data is and isn’t, and what a programme costs in time and money."
        image="/images/site/researchsat-payload-assembly-gloved-hands.webp"
        alt="Gloved hands assembling an ADI-Lab payload"
        caption="ADI-Lab payload assembly"
        focus="50% 40%"
        compact
      >
        <div className="faq-search">
          <div className="field">
            <label htmlFor="faq-q" className="sr-only">Search the FAQ</label>
            <input id="faq-q" type="search" placeholder="Search questions…" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
        </div>
      </Masthead>

      {hits ? (
        <section className="section--tight">
          <div className="wrap">
            <div className="gutter">
              <div className="gutter-label"><span className="num">{hits.length}</span>Matches</div>
              <div>
                {hits.length === 0 ? (
                  <p className="body">Nothing matches “{query}”. Try “cost”, “GMP”, “MagRise” or “timeline”.</p>
                ) : (
                  <Accordion name="search" items={hits.map((i) => ({ q: i.q, a: i.group + " — " + i.a }))} defaultOpen={0} />
                )}
              </div>
            </div>
          </div>
        </section>
      ) : (
        FAQ_GROUPS.map((g) => (
          <section key={g.id} className="section--tight" id={g.id} style={{ paddingTop: "2.5rem", paddingBottom: "2.5rem" }}>
            <div className="wrap">
              <div className="gutter">
                <div className="gutter-label"><span className="num">{g.n}</span>{g.title}</div>
                <div>
                  <h2 style={{ fontSize: "clamp(1.4rem, 2.2vw, 1.9rem)", marginBottom: "1.2rem" }}>{g.title}</h2>
                  <Accordion name={g.id} items={g.items} defaultOpen={-1} />
                </div>
              </div>
            </div>
          </section>
        ))
      )}

      <CTABand line="Question not here? Ask a scientist." button="Book a feasibility call" />
    </div>
  );
}
