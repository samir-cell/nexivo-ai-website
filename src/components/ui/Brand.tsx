type LogoProps = {
  /** Use light text for dark backgrounds */
  light?: boolean;
  className?: string;
};

/** Nexivo AI text-based brand identity with a small workflow mark. */
export function Brand({ light = false, className = "" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[0.8rem] ${
          light ? "bg-white" : "bg-ink"
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 32 32" className="h-[22px] w-[22px]" fill="none">
          <path
            d="M9 10.5h6.2a5.3 5.3 0 0 1 5.3 5.3v.7"
            stroke={light ? "#171B2E" : "#8B80F5"}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M20.5 16.5v.7a5.3 5.3 0 0 1-5.3 5.3H9"
            stroke={light ? "#171B2E" : "#FFFFFF"}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="8" cy="10.5" r="2.7" fill={light ? "#6558E8" : "#8B80F5"} />
          <circle cx="20.5" cy="21" r="2.7" fill={light ? "#171B2E" : "#FFFFFF"} />
          <circle cx="8" cy="22.5" r="2.7" fill={light ? "#4779F5" : "#4779F5"} />
        </svg>
      </span>
      <span className={`flex items-baseline gap-1.5 ${light ? "text-white" : "text-ink"}`}>
        <span className="font-display text-[1.3rem] font-extrabold leading-none tracking-[-0.04em]">
          Nexivo
        </span>{" "}
        <span className="rounded-md bg-accent px-1.5 py-0.5 font-sans text-[0.6rem] font-bold uppercase leading-none tracking-[0.12em] text-white">
          AI
        </span>
        <span className="sr-only"> — home</span>
      </span>
    </span>
  );
}
