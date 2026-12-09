interface RyaffanLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function RyaffanLogo({
  variant = 'dark',
  className = '',
}: RyaffanLogoProps) {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#102B46]';
  const beamColor = variant === 'light' ? '#FFFFFF' : '#102B46';

  return (
    <span
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Architectural Roofline & Structural Pillar Mark */}
        <path
          d="M4 17L18 6L32 17"
          stroke="#D6AC52"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.5 16.5V29.5H27.5V16.5"
          stroke={beamColor}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 29.5V21.5H21V29.5"
          stroke="#D6AC52"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`font-display text-xl font-extrabold tracking-[0.08em] ${textColor}`}
      >
        RYAFFAN
      </span>
    </span>
  );
}
