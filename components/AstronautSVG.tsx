

export default function AstronautSVG() {
  return (
    <svg
      viewBox="0 0 200 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      {/* ── Helmet outer shell ── */}
      <circle cx="100" cy="70" r="44" fill="#141630" stroke="#7df9c8" strokeWidth="2.5" />

      {/* ── Visor (dark tinted window) ── */}
      <ellipse cx="100" cy="72" rx="28" ry="26" fill="#0b1f34" stroke="#7df9c8" strokeWidth="1.5" />

      {/* ── Visor shine — adds depth ── */}
      <ellipse
        cx="89" cy="62" rx="9" ry="5.5"
        fill="white" fillOpacity="0.07"
        transform="rotate(-20 89 62)"
      />

      {/* ── Inner glow inside visor ── */}
      <circle cx="100" cy="72" r="15" fill="rgba(125,249,200,0.05)" />

      {/* ── Body suit ── */}
      <rect x="60" y="108" width="80" height="66" rx="22" fill="#141630" stroke="#7df9c8" strokeWidth="2" />

      {/* ── Chest control panel ── */}
      <rect
        x="78" y="120" width="44" height="24" rx="7"
        fill="#0a0c1e" stroke="#7df9c8" strokeWidth="1" fillOpacity="0.85"
      />

      {/* ── Chest status light ── */}
      <circle cx="100" cy="132" r="4.5" fill="#7df9c8" fillOpacity="0.9" />

      {/* ── Left arm ── */}
      <rect
        x="32" y="113" width="30" height="19" rx="9.5"
        fill="#141630" stroke="#7df9c8" strokeWidth="1.8"
        transform="rotate(-18 32 113)"
      />
      {/* Left glove */}
      <ellipse cx="24" cy="138" rx="12" ry="9" fill="#7df9c8" fillOpacity="0.85" />

      {/* ── Right arm ── */}
      <rect
        x="138" y="113" width="30" height="19" rx="9.5"
        fill="#141630" stroke="#7df9c8" strokeWidth="1.8"
        transform="rotate(18 168 113)"
      />
      {/* Right glove */}
      <ellipse cx="176" cy="138" rx="12" ry="9" fill="#7df9c8" fillOpacity="0.85" />

      {/* ── Left leg ── */}
      <rect x="68" y="168" width="25" height="30" rx="10" fill="#141630" stroke="#7df9c8" strokeWidth="1.8" />

      {/* ── Right leg ── */}
      <rect x="107" y="168" width="25" height="30" rx="10" fill="#141630" stroke="#7df9c8" strokeWidth="1.8" />

      {/* ── Backpack (life support) ── */}
      <rect x="40" y="115" width="20" height="40" rx="6" fill="#0a0c1e" stroke="#4a4b6a" strokeWidth="1.5" />

      {/* ── Decorative floating stars around astronaut ── */}
      <circle cx="44"  cy="58"  r="2"   fill="#f7c948" fillOpacity="0.75" />
      <circle cx="163" cy="88"  r="1.5" fill="#f7c948" fillOpacity="0.55" />
      <circle cx="53"  cy="158" r="1.5" fill="#ffffff" fillOpacity="0.4"  />
      <circle cx="166" cy="52"  r="2.5" fill="#ffffff" fillOpacity="0.3"  />
      <circle cx="30"  cy="100" r="1.5" fill="#7df9c8" fillOpacity="0.5"  />
      <circle cx="172" cy="165" r="1"   fill="#7df9c8" fillOpacity="0.4"  />
    </svg>
  );
}
