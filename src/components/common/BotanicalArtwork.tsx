interface BotanicalProps {
  className?: string;
}

export function OliveBranchSketch({ className = '' }: BotanicalProps) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none text-olive-brand/35 ${className}`}
    >
      <path d="M22 158 C62 126, 108 78, 158 24" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M54 128 C34 114, 30 92, 46 84 C60 94, 62 112, 54 128 Z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M84 102 C106 98, 126 106, 130 120 C112 124, 94 116, 84 102 Z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M94 86 C76 70, 74 48, 90 40 C104 52, 104 72, 94 86 Z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M122 60 C142 54, 158 60, 162 72 C146 78, 132 72, 122 60 Z" stroke="currentColor" strokeWidth="1.2" />
      <ellipse cx="70" cy="126" rx="7" ry="10" transform="rotate(-24 70 126)" stroke="currentColor" strokeWidth="1.2" />
      <ellipse cx="114" cy="84" rx="6.5" ry="9.5" transform="rotate(18 114 84)" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function BasilLeavesSketch({ className = '' }: BotanicalProps) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none text-olive-brand/35 ${className}`}
    >
      <path d="M70 124 C70 98, 70 74, 70 50" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M70 86 C42 84, 24 64, 28 42 C48 40, 68 58, 70 86 Z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M70 84 C98 82, 116 62, 112 40 C92 38, 72 56, 70 84 Z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M70 58 C56 40, 58 20, 70 12 C82 20, 84 40, 70 58 Z" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function GarlicBulbSketch({ className = '' }: BotanicalProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none text-olive-brand/30 ${className}`}
    >
      <path
        d="M60 18 C58 34, 48 44, 34 56 C22 66, 24 88, 42 94 C52 98, 68 98, 78 94 C96 88, 98 66, 86 56 C72 44, 62 34, 60 18 Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M60 32 C50 54, 48 76, 54 96" stroke="currentColor" strokeWidth="1.1" />
      <path d="M60 32 C70 54, 72 76, 66 96" stroke="currentColor" strokeWidth="1.1" />
      <path d="M56 18 L64 18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function ChamomileFlowerSketch({ className = '' }: BotanicalProps) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none text-olive-brand/35 ${className}`}
    >
      <path d="M44 166 C56 132, 74 108, 94 82" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M54 140 C34 134, 24 120, 32 110 C44 114, 52 126, 54 140 Z" stroke="currentColor" strokeWidth="1.15" />
      <path d="M68 118 C88 122, 102 132, 98 144 C84 142, 74 132, 68 118 Z" stroke="currentColor" strokeWidth="1.15" />
      <g transform="translate(96 72)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <ellipse
            key={angle}
            cx="0"
            cy="-20"
            rx="6"
            ry="13"
            transform={`rotate(${angle})`}
            stroke="currentColor"
            strokeWidth="1.2"
          />
        ))}
        <circle cx="0" cy="0" r="8" fill="#B38655" fillOpacity="0.22" stroke="#B38655" strokeOpacity="0.55" strokeWidth="1.3" />
      </g>
      <path d="M66 124 C78 102, 114 96, 136 96" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <g transform="translate(142 96)">
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <ellipse
            key={angle}
            cx="0"
            cy="-10"
            rx="3.6"
            ry="7"
            transform={`rotate(${angle})`}
            stroke="currentColor"
            strokeWidth="1.1"
          />
        ))}
        <circle cx="0" cy="0" r="4.5" fill="#B38655" fillOpacity="0.25" stroke="#B38655" strokeOpacity="0.55" strokeWidth="1.1" />
      </g>
    </svg>
  );
}

export function WildflowerSprigSketch({ className = '' }: BotanicalProps) {
  return (
    <svg
      viewBox="0 0 180 220"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none text-caramel-brand/40 ${className}`}
    >
      <path d="M90 206 C86 154, 96 96, 108 26" stroke="#5B6940" strokeOpacity="0.4" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M90 162 C64 148, 48 126, 42 104" stroke="#5B6940" strokeOpacity="0.35" strokeWidth="1.15" strokeLinecap="round" />
      <path d="M94 128 C122 118, 140 100, 150 78" stroke="#5B6940" strokeOpacity="0.35" strokeWidth="1.15" strokeLinecap="round" />
      <g transform="translate(108 34)">
        {[0, 72, 144, 216, 288].map((angle) => (
          <ellipse key={angle} cx="0" cy="-12" rx="5" ry="9" transform={`rotate(${angle})`} stroke="currentColor" strokeWidth="1.2" />
        ))}
        <circle cx="0" cy="0" r="4" fill="#B38655" fillOpacity="0.3" />
      </g>
      <g transform="translate(42 98)">
        {[0, 72, 144, 216, 288].map((angle) => (
          <ellipse key={angle} cx="0" cy="-9" rx="4" ry="7" transform={`rotate(${angle})`} stroke="currentColor" strokeWidth="1.15" />
        ))}
        <circle cx="0" cy="0" r="3.2" fill="#B38655" fillOpacity="0.3" />
      </g>
      <g transform="translate(150 74)">
        {[0, 72, 144, 216, 288].map((angle) => (
          <ellipse key={angle} cx="0" cy="-8" rx="3.5" ry="6.5" transform={`rotate(${angle})`} stroke="currentColor" strokeWidth="1.1" />
        ))}
        <circle cx="0" cy="0" r="3" fill="#B38655" fillOpacity="0.3" />
      </g>
      <circle cx="72" cy="70" r="3.5" stroke="#5B6940" strokeOpacity="0.38" strokeWidth="1.1" />
      <circle cx="128" cy="146" r="4" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="58" cy="172" r="3" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

export function CozyPageBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <ChamomileFlowerSketch className="absolute -top-6 -left-8 h-44 w-44 opacity-70 md:h-60 md:w-60 md:opacity-90" />
      <WildflowerSprigSketch className="absolute top-20 -right-8 h-52 w-44 opacity-65 md:h-72 md:w-60 md:opacity-90" />
      <OliveBranchSketch className="absolute top-1/2 -left-12 hidden h-56 w-56 -translate-y-1/2 opacity-60 lg:block" />
      <ChamomileFlowerSketch className="absolute right-0 bottom-16 h-40 w-40 -scale-x-100 opacity-65 md:bottom-4 md:h-56 md:w-56 md:opacity-85" />
      <BasilLeavesSketch className="absolute bottom-20 -left-6 h-32 w-32 opacity-60 md:bottom-6 md:h-44 md:w-44 md:opacity-80" />
    </div>
  );
}
