import type { ReactNode } from "react";

export function FigureNote({ num, children }: { num: string; children: ReactNode }) {
  return (
    <figcaption className="figure-cap">
      <span>
        <span className="n">{num}</span> {children}
      </span>
      <span>ResearchSat</span>
    </figcaption>
  );
}
