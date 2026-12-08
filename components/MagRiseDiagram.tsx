/** Schematic cross-section of diamagnetic levitation in a magnet bore. Method illustration, not a hardware drawing. */
export function MagRiseDiagram() {
  const ink = "#17242D";
  const slate = "#687E7C";
  const teal = "#107E7D";
  const red = "#FF3241";
  return (
    <svg viewBox="0 0 640 400" role="img" aria-labelledby="mr-t mr-d" style={{ width: "100%", height: "auto", display: "block" }}>
      <title id="mr-t">How MagRise levitates a sample</title>
      <desc id="mr-d">
        Cross-section of a vertical magnet bore. Coils on both sides create a field that is strongest at the bore centre and falls off upward.
        A sample droplet sits above the centre where the upward diamagnetic force balances its weight.
      </desc>
      <rect width="640" height="400" fill="#F4F7F3" />
      {/* coils */}
      {[0, 1].map((side) => {
        const x = side === 0 ? 150 : 410;
        return (
          <g key={side}>
            <rect x={x} y="60" width="80" height="280" fill="#fff" stroke={ink} strokeWidth="1.2" />
            {Array.from({ length: 9 }).map((_, i) => (
              <line key={i} x1={x} x2={x + 80} y1={84 + i * 29} y2={84 + i * 29} stroke={slate} strokeWidth="0.8" opacity="0.6" />
            ))}
          </g>
        );
      })}
      <text x="190" y="50" textAnchor="middle" fontSize="12" fill={slate} fontFamily="Public Sans, sans-serif">Magnet coil</text>
      <text x="450" y="50" textAnchor="middle" fontSize="12" fill={slate} fontFamily="Public Sans, sans-serif">Magnet coil</text>
      {/* bore */}
      <rect x="230" y="40" width="180" height="320" fill="none" stroke={slate} strokeDasharray="4 4" strokeWidth="0.9" />
      {/* field lines */}
      {[-60, -30, 0, 30, 60].map((dx) => (
        <path
          key={dx}
          d={`M ${320 + dx * 1.4} 360 C ${320 + dx * 0.6} 280, ${320 + dx * 0.6} 120, ${320 + dx * 1.4} 40`}
          fill="none"
          stroke={teal}
          strokeWidth="1"
          opacity={dx === 0 ? 0.9 : 0.5}
        />
      ))}
      {/* field strength gradient marker */}
      <line x1="560" y1="70" x2="560" y2="330" stroke={ink} strokeWidth="1" />
      <path d="M555 76 L560 66 L565 76" fill="none" stroke={ink} strokeWidth="1" />
      <text x="574" y="74" fontSize="12" fill={ink} fontFamily="Public Sans, sans-serif">weaker</text>
      <text x="574" y="204" fontSize="12" fill={ink} fontFamily="Public Sans, sans-serif">strongest</text>
      <text x="574" y="334" fontSize="12" fill={ink} fontFamily="Public Sans, sans-serif">weaker</text>
      <text x="560" y="360" textAnchor="middle" fontSize="11" fill={slate} fontFamily="Public Sans, sans-serif">Field</text>
      {/* sample */}
      <circle cx="320" cy="138" r="18" fill="#BCD8D5" stroke={ink} strokeWidth="1.2" />
      <text x="320" y="142" textAnchor="middle" fontSize="11" fill={ink} fontFamily="Public Sans, sans-serif">sample</text>
      {/* forces */}
      <line x1="280" y1="132" x2="280" y2="82" stroke={teal} strokeWidth="2" />
      <path d="M273 92 L280 80 L287 92" fill={teal} />
      <text x="272" y="76" textAnchor="end" fontSize="12" fill={teal} fontFamily="Public Sans, sans-serif">Diamagnetic lift</text>
      <line x1="360" y1="144" x2="360" y2="194" stroke={red} strokeWidth="2" />
      <path d="M353 184 L360 196 L367 184" fill={red} />
      <text x="368" y="210" fontSize="12" fill={red} fontFamily="Public Sans, sans-serif">Weight</text>
      <text x="320" y="390" textAnchor="middle" fontSize="12" fill={slate} fontFamily="Public Sans, sans-serif">
        Where the two forces balance, convection slows and particles stop settling.
      </text>
    </svg>
  );
}
