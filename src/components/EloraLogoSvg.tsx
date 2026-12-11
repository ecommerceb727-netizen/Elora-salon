interface EloraLogoSvgProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  className?: string;
}

export function EloraLogoSvg({
  variant = 'dark',
  showTagline = true,
  className = 'w-full max-w-md h-auto',
}: EloraLogoSvgProps) {
  const primaryFill = variant === 'light' ? '#FFFFFF' : '#29221F';
  const accentStroke = '#B69A70';
  const taglineFill = variant === 'light' ? '#E8DDD0' : '#5C4F49';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 640 220"
      className={className}
      role="img"
      aria-label="Élora Beauty Lounge"
    >
      <path
        d="M294 58 L294 30 C294 15 306 8 320 8 C334 8 346 15 346 30 L346 58"
        fill="none"
        stroke={accentStroke}
        strokeWidth="1.5"
      />
      <path
        d="M320 17 C315 27 315 40 320 49 C325 40 325 27 320 17 Z"
        fill="none"
        stroke={accentStroke}
        strokeWidth="1.2"
      />
      <line
        x1="248"
        y1="58"
        x2="392"
        y2="58"
        stroke={accentStroke}
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      <text
        x="320"
        y="116"
        textAnchor="middle"
        fill={primaryFill}
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="58"
        letterSpacing="18"
        fontWeight="400"
      >
        ÉLORA
      </text>
      <text
        x="320"
        y="148"
        textAnchor="middle"
        fill={accentStroke}
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontSize="13"
        letterSpacing="7"
        fontWeight="500"
      >
        BEAUTY LOUNGE
      </text>
      {showTagline && (
        <text
          x="320"
          y="188"
          textAnchor="middle"
          fill={taglineFill}
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontStyle="italic"
          fontSize="17"
          letterSpacing="0.5"
        >
          Where Beauty Meets Its Most Beautiful Expression.
        </text>
      )}
    </svg>
  );
}
