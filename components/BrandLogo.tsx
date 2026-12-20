/**
 * SATR. primary wordmark: the S/A/T strokes plus the seated R-programmer
 * character and the orange period. Pure paths, no image asset.
 */
export function BrandLogo({ className = "brand__logo" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 656 234"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-hidden="true"
    >
      {/* S */}
      <path
        d="M116 96V74H48C27 74 16 86 16 107C16 127 28 139 50 139H86C108 139 119 151 119 175C119 199 107 215 84 215H16V184"
        stroke="#FDF9EF"
        strokeWidth="21"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* A */}
      <path
        d="M167 215L221 74H231L285 215"
        stroke="#FDF9EF"
        strokeWidth="21"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <line x1="184" y1="168" x2="268" y2="168" stroke="#FDF9EF" strokeWidth="20" />
      <line x1="146" y1="215" x2="193" y2="215" stroke="#FDF9EF" strokeWidth="21" />
      <line x1="259" y1="215" x2="306" y2="215" stroke="#FDF9EF" strokeWidth="21" />
      {/* T */}
      <path
        d="M316 97V74H418V97"
        stroke="#FDF9EF"
        strokeWidth="21"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <line x1="367" y1="74" x2="367" y2="215" stroke="#FDF9EF" strokeWidth="21" />
      <line x1="339" y1="215" x2="395" y2="215" stroke="#FDF9EF" strokeWidth="21" />
      {/* R (seated programmer character) */}
      <g transform="translate(454, 0)" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="99" cy="30" r="20.5" stroke="#FDF9EF" strokeWidth="10" />
        <path d="M68 46C34 49 18 76 19 108C20 128 34 134 56 134" stroke="#FDF9EF" strokeWidth="10" />
        <line x1="23" y1="120" x2="23" y2="224" stroke="#FDF9EF" strokeWidth="10" />
        <line x1="10" y1="224" x2="36" y2="224" stroke="#FDF9EF" strokeWidth="10" />
        <line x1="81" y1="138" x2="134" y2="224" stroke="#FDF9EF" strokeWidth="10" />
        <line x1="126" y1="224" x2="152" y2="224" stroke="#FDF9EF" strokeWidth="10" />
        <path d="M41 80C44 102 58 114 78 114C89 114 96 117 96 125" stroke="#FDF9EF" strokeWidth="10" />
        <line x1="111" y1="71" x2="118" y2="83" stroke="#FDF9EF" strokeWidth="7.5" />
        <line x1="99" y1="90" x2="111" y2="95" stroke="#FDF9EF" strokeWidth="7.5" />
        <path d="M56 134H122L144 88" stroke="#FF700A" strokeWidth="10.5" />
      </g>
      {/* Orange period */}
      <circle cx="638" cy="216" r="11.5" fill="#FF700A" />
    </svg>
  );
}
