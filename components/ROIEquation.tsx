export function ROIEquation({ highlight }: { highlight?: "nogo" }) {
  return (
    <div
      className="eq"
      role="math"
      aria-label="Expected value equals probability of signal times value if go, plus one minus probability of signal times value of no-go, minus programme cost"
    >
      <span className="v">E[V]</span>
      <span className="op">=</span>
      <span className="v">P<sub>signal</sub></span>
      <span className="op">×</span>
      <span className="v">V<sub>go</sub></span>
      <span className="op">+</span>
      <span className="grp"><span className="v">(1 − P<sub>signal</sub>)</span></span>
      <span className="op">×</span>
      <span className="v" style={highlight === "nogo" ? { color: "var(--teal)" } : undefined}>V<sub>no-go</sub></span>
      <span className="op">−</span>
      <span className="v">C<sub>program</sub></span>
    </div>
  );
}
