"use client";

type MarkProps = {
  name: string;
  mark: string;
  className?: string;
};

/** Decorative client wordmarks — SVG so they always look intentional */
export function ClientMark({ name, mark, className = "" }: MarkProps) {
  const stroke = "currentColor";

  const glyph = (() => {
    switch (mark) {
      case "VH":
        return (
          <g fill="none" stroke={stroke} strokeWidth="1.2">
            <path d="M8 28 L18 8 L28 28" />
            <path d="M12 22 H24" />
            <circle cx="18" cy="14" r="2.2" fill={stroke} stroke="none" />
          </g>
        );
      case "NA":
        return (
          <g fill="none" stroke={stroke} strokeWidth="1.2">
            <path d="M8 28 V10 L28 28 V10" />
          </g>
        );
      case "CL":
        return (
          <g fill="none" stroke={stroke} strokeWidth="1.2">
            <rect x="9" y="9" width="18" height="18" rx="1" />
            <path d="M9 18 H27 M18 9 V27" strokeDasharray="2 2" />
          </g>
        );
      case "HC":
        return (
          <g fill="none" stroke={stroke} strokeWidth="1.2">
            <path d="M6 24 L18 8 L30 24 Z" />
            <path d="M14 24 V16 H22 V24" />
          </g>
        );
      case "SG":
        return (
          <g fill="none" stroke={stroke} strokeWidth="1.2">
            <circle cx="18" cy="18" r="10" />
            <path d="M14 18 C14 14 22 14 22 18 C22 22 14 22 14 18" />
          </g>
        );
      case "KE":
        return (
          <g fill="none" stroke={stroke} strokeWidth="1.2">
            <path d="M10 28 V8 H18 C24 8 26 12 26 14.5 C26 18 22 20 18 20 H10" />
            <path d="M18 20 L26 28" />
          </g>
        );
      case "FF":
        return (
          <g fill="none" stroke={stroke} strokeWidth="1.2">
            <path d="M10 28 V8 H26" />
            <path d="M10 18 H22" />
            <path d="M16 28 V8 H28" opacity="0.45" />
            <path d="M16 18 H24" opacity="0.45" />
          </g>
        );
      case "LH":
        return (
          <g fill="none" stroke={stroke} strokeWidth="1.2">
            <path d="M18 7 L18 14" />
            <path d="M12 14 H24 L22 28 H14 Z" />
            <circle cx="18" cy="20" r="2" fill={stroke} stroke="none" />
          </g>
        );
      default:
        return (
          <text
            x="18"
            y="22"
            textAnchor="middle"
            fontSize="11"
            fontFamily="Georgia, serif"
            fill={stroke}
          >
            {mark}
          </text>
        );
    }
  })();

  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 ${className}`}
      title={name}
    >
      <svg viewBox="0 0 36 36" className="h-10 w-10 opacity-70" aria-hidden>
        {glyph}
      </svg>
      <span className="text-center text-[10px] tracking-[0.18em] uppercase opacity-55">{name}</span>
    </div>
  );
}
