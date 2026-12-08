import type { ReactNode } from "react";

/* Simple line schematics: left panel = 1 g, right panel = microgravity.
   Deliberately schematic, not photographic. */
export function EnvDiagram({ kind }: { kind: string }) {
  const W = 132;
  const H = 108;
  const gap = 22;
  const ink = "currentColor"; // follows the theme text colour
  const slate = "#687E7C";
  const teal = "#107E7D";
  const red = "#FF3241";

  const Panel = ({ x, title, children }: { x: number; title: string; children: ReactNode }) => (
    <g transform={"translate(" + x + ",0)"}>
      <text x={W / 2} y="9" textAnchor="middle" fontFamily="Mono, monospace" fontSize="6.4" fill={slate} letterSpacing="1.1">
        {title}
      </text>
      <rect x="0.5" y="16.5" width={W - 1} height={H - 20} fill="none" stroke="currentColor" strokeOpacity="0.18" strokeWidth="0.7" />
      {children}
    </g>
  );

  let earth: ReactNode = null;
  let orbit: ReactNode = null;

  if (kind === "convection") {
    earth = (
      <g>
        <rect x="26" y="66" width="18" height="18" fill={ink} fillOpacity="0.85" />
        <path d="M44 70c10 -4 16 -8 20 -14" stroke={red} strokeWidth="1" fill="none" />
        <path d="M64 56c4 8 -2 14 -8 18" stroke={red} strokeWidth="1" fill="none" strokeDasharray="2 2" />
        <path d="M46 84c8 2 14 0 18 -6" stroke={slate} strokeWidth="0.8" fill="none" strokeDasharray="2 2" />
        <text x="66" y="96" fontFamily="Mono, monospace" fontSize="5.2" fill={slate}>pulsed growth</text>
        <text x="26" y="96" fontFamily="Mono, monospace" fontSize="5.2" fill={slate}>crystal</text>
      </g>
    );
    orbit = (
      <g>
        <rect x="26" y="66" width="18" height="18" fill={ink} fillOpacity="0.85" />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={44 + 8 + i * 9} cy={66 + 9} r={12 + i * 9} fill="none" stroke={teal} strokeWidth="0.7" strokeDasharray="2 2.5" />
        ))}
        <text x="72" y="96" textAnchor="middle" fontFamily="Mono, monospace" fontSize="5.2" fill={teal}>diffusion only</text>
      </g>
    );
  } else if (kind === "sedimentation") {
    earth = (
      <g>
        {[[30, 40], [48, 44], [66, 38], [84, 46], [100, 42]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={2.6 + (i % 2)} fill={ink} fillOpacity="0.7" />
        ))}
        {[[34, 84], [42, 88], [52, 86], [58, 90], [44, 92]].map(([x, y], i) => (
          <circle key={"b" + i} cx={x} cy={y} r={2.2} fill={ink} fillOpacity="0.55" />
        ))}
        <path d="M64 52v22" stroke={red} strokeWidth="1" />
        <path d="M60.5 70l3.5 4 3.5-4" stroke={red} strokeWidth="1" fill="none" />
        <text x="76" y="88" fontFamily="Mono, monospace" fontSize="5.2" fill={slate}>sorted by size</text>
      </g>
    );
    orbit = (
      <g>
        {[[34, 58], [52, 48], [70, 60], [88, 50], [104, 62], [46, 76], [74, 78], [96, 74]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={2.2 + (i % 3) * 0.6} fill={ink} fillOpacity="0.7" />
        ))}
        <text x="66" y="96" textAnchor="middle" fontFamily="Mono, monospace" fontSize="5.2" fill={teal}>suspended</text>
      </g>
    );
  } else if (kind === "containerless") {
    earth = (
      <g>
        <path d="M34 34v44a16 16 0 0032 0V34" stroke={ink} strokeWidth="0.9" fill="none" strokeOpacity="0.5" />
        <path d="M34 34h32" stroke={ink} strokeWidth="0.9" strokeOpacity="0.5" />
        <ellipse cx="50" cy="74" rx="9" ry="6" fill={teal} fillOpacity="0.28" stroke={teal} strokeWidth="0.7" />
        <text x="50" y="92" textAnchor="middle" fontFamily="Mono, monospace" fontSize="5.2" fill={slate}>crucible</text>
        <path d="M70 60h8" stroke={red} strokeWidth="1" />
        <text x="80" y="62" fontFamily="Mono, monospace" fontSize="5" fill={red}>wall</text>
      </g>
    );
    orbit = (
      <g>
        <ellipse cx="66" cy="58" rx="11" ry="8" fill={teal} fillOpacity="0.3" stroke={teal} strokeWidth="0.8" />
        {[0, 60, 120, 180, 240, 300].map((a, i) => {
          const r = (a * Math.PI) / 180;
          return <circle key={i} cx={66 + Math.cos(r) * 22} cy={58 + Math.sin(r) * 17} r="0.9" fill={ink} fillOpacity="0.5" />;
        })}
        <ellipse cx="66" cy="58" rx="22" ry="17" fill="none" stroke={slate} strokeWidth="0.6" strokeDasharray="2 3" />
        <text x="66" y="92" textAnchor="middle" fontFamily="Mono, monospace" fontSize="5.2" fill={teal}>levitated</text>
      </g>
    );
  } else if (kind === "vacuum") {
    earth = (
      <g>
        <rect x="28" y="34" width="76" height="48" fill="none" stroke={ink} strokeOpacity="0.45" strokeWidth="0.9" />
        <rect x="30" y="36" width="72" height="44" fill="none" stroke={ink} strokeOpacity="0.2" strokeWidth="0.5" strokeDasharray="1 2" />
        <rect x="44" y="74" width="44" height="4" fill={ink} fillOpacity="0.75" />
        {[0, 1, 2].map((i) => <circle key={i} cx={40 + i * 6} cy={44 + i * 4} r="0.9" fill={slate} />)}
        <text x="66" y="94" textAnchor="middle" fontFamily="Mono, monospace" fontSize="5.2" fill={slate}>chamber walls</text>
      </g>
    );
    orbit = (
      <g>
        <path d="M40 30v40" stroke={ink} strokeWidth="4" strokeOpacity="0.8" />
        <path d="M46 42h64M46 58h64" stroke={teal} strokeWidth="0.7" strokeDasharray="3 3" />
        <path d="M46 50h18" stroke={ink} strokeWidth="1" />
        <text x="66" y="74" textAnchor="middle" fontFamily="Mono, monospace" fontSize="5.2" fill={teal}>wall-free wake</text>
        <text x="20" y="52" fontFamily="Mono, monospace" fontSize="5" fill={slate}>shield</text>
      </g>
    );
  } else {
    earth = (
      <g>
        <path d="M56 34c-8 10 -6 24 2 32 8 8 20 6 24 -2" stroke={ink} strokeWidth="0.9" fill="none" strokeOpacity="0.55" />
        <path d="M56 34c6 6 8 14 6 22" stroke={ink} strokeWidth="0.7" fill="none" strokeOpacity="0.3" />
        <path d="M66 22v10M60 26l6-4 6 4" stroke={red} strokeWidth="0.9" fill="none" />
        <text x="66" y="94" textAnchor="middle" fontFamily="Mono, monospace" fontSize="5.2" fill={slate}>loaded, flat</text>
      </g>
    );
    orbit = (
      <g>
        <circle cx="52" cy="52" r="5" fill={teal} fillOpacity="0.35" stroke={teal} strokeWidth="0.7" />
        <circle cx="66" cy="58" r="5" fill={teal} fillOpacity="0.35" stroke={teal} strokeWidth="0.7" />
        <circle cx="78" cy="50" r="5" fill={teal} fillOpacity="0.35" stroke={teal} strokeWidth="0.7" />
        <circle cx="62" cy="68" r="5" fill={teal} fillOpacity="0.35" stroke={teal} strokeWidth="0.7" />
        <text x="66" y="94" textAnchor="middle" fontFamily="Mono, monospace" fontSize="5.2" fill={teal}>3D aggregate</text>
      </g>
    );
  }

  return (
    <svg
      viewBox={"0 0 " + (W * 2 + gap) + " " + H}
      width="100%"
      role="img"
      aria-label={"Schematic: on Earth versus in orbit for " + kind}
      style={{ maxWidth: "320px" }}
    >
      <Panel x={0} title="ON EARTH">{earth}</Panel>
      <Panel x={W + gap} title="IN ORBIT">{orbit}</Panel>
    </svg>
  );
}
