import { Tbc } from "./Tbc";

export function SpecTable({ rows }: { rows: [string, string, boolean?][] }) {
  return (
    <div className="spec">
      {rows.map(([k, v, tbc]) => (
        <div className="spec-row" key={k}>
          <div className="spec-k">{k}</div>
          <div className="spec-v">{tbc ? <Tbc>{v || "confirm value"}</Tbc> : v}</div>
        </div>
      ))}
    </div>
  );
}
