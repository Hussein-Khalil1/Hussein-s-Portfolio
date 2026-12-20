const base = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
};

export function MicIcon({ size = 20 }: { size?: number }) {
  return (
    <svg {...base} width={size} height={size} strokeWidth={2}>
      <path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z" />
      <path d="M19 11a7 7 0 0 1-14 0M12 18v3" />
    </svg>
  );
}

export function DownloadIcon({ size = 18, strokeWidth = 1.5 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg {...base} width={size} height={size} strokeWidth={strokeWidth}>
      <path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" />
    </svg>
  );
}

export function ChevronLeftIcon() {
  return (
    <svg {...base} width={18} height={18} strokeWidth={1.5}>
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

export function InfoIcon() {
  return (
    <svg {...base} width={18} height={18} strokeWidth={1.5} stroke="#52525B" className="mt-0.5 flex-none">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </svg>
  );
}
