import type { ReactNode } from "react";

type SectionIntroProps = {
  eyebrow: string;
  heading: ReactNode;
  intro?: ReactNode;
  /** Use light text on dark backgrounds */
  light?: boolean;
  align?: "left" | "center";
  headingId?: string;
  className?: string;
  headingClassName?: string;
};

/** Consistent eyebrow + heading + optional intro used across sections. */
export function SectionIntro({
  eyebrow,
  heading,
  intro,
  light = false,
  align = "left",
  headingId,
  className = "",
  headingClassName = "",
}: SectionIntroProps) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "mx-auto max-w-3xl text-center" : ""} ${className}`}>
      <p className={`eyebrow ${light ? "text-white/60" : "text-muted"}`}>{eyebrow}</p>
      <h2
        id={headingId}
        className={`mt-4 font-display text-[clamp(2rem,4vw,3.35rem)] font-extrabold leading-[1.08] tracking-[-0.035em] ${
          light ? "text-white" : "text-ink"
        } ${headingClassName}`}
      >
        {heading}
      </h2>
      {intro ? (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            centered ? "mx-auto max-w-2xl" : "max-w-xl"
          } ${light ? "text-white/70" : "text-muted"}`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
