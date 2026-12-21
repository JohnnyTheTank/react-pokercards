export interface ModernBackProps {
  foregroundColor: string;
  backgroundColor: string;
  idPrefix: string;
}

export function ModernBack({ foregroundColor, backgroundColor, idPrefix }: ModernBackProps) {
  const patternId = `${idPrefix}-modern-lattice`;
  const clipId = `${idPrefix}-modern-clip`;

  return (
    <>
      <defs>
        <pattern id={patternId} width="14" height="14" patternUnits="userSpaceOnUse">
          <path
            d="M7,0 L14,7 L7,14 L0,7 Z"
            fill="none"
            stroke={foregroundColor}
            strokeWidth="1.1"
            strokeOpacity="0.65"
          />
          <circle cx="7" cy="7" r="1.4" fill={foregroundColor} fillOpacity="0.7" />
        </pattern>
        <clipPath id={clipId}>
          <rect x="12" y="12" width="126" height="176" rx="6" ry="6" />
        </clipPath>
      </defs>

      {/* Outer white card frame */}
      <rect
        x="0.75"
        y="0.75"
        width="148.5"
        height="198.5"
        rx="11"
        ry="11"
        fill="#ffffff"
        stroke="#d4d4d8"
        strokeWidth="1.5"
      />

      {/* Colored background field */}
      <rect x="9" y="9" width="132" height="182" rx="7" ry="7" fill={backgroundColor} />

      {/* Geometric lattice pattern */}
      <rect
        x="12"
        y="12"
        width="126"
        height="176"
        rx="6"
        ry="6"
        fill={`url(#${patternId})`}
        clipPath={`url(#${clipId})`}
      />

      {/* Crisp double inner frame */}
      <rect
        x="13"
        y="13"
        width="124"
        height="174"
        rx="5"
        ry="5"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.7"
        strokeWidth="1.2"
      />
      <rect
        x="17"
        y="17"
        width="116"
        height="166"
        rx="3"
        ry="3"
        fill="none"
        stroke={foregroundColor}
        strokeWidth="1"
      />

      {/* Center diamond emblem */}
      <g transform="translate(75 100)">
        <path
          d="M0,-24 L18,0 L0,24 L-18,0 Z"
          fill={backgroundColor}
          stroke="#ffffff"
          strokeOpacity="0.85"
          strokeWidth="1.5"
        />
        <path d="M0,-14 L10.5,0 L0,14 L-10.5,0 Z" fill={foregroundColor} />
        <circle cx="0" cy="0" r="3" fill="#ffffff" fillOpacity="0.9" />
      </g>
    </>
  );
}
