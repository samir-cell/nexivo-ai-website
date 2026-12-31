import { iconMap, type IconName } from "../../lib/icons";

type IconProps = {
  name: IconName;
  className?: string;
  strokeWidth?: number;
};

/**
 * Renders a decorative icon from the curated icon set.
 * LinkedIn is a small inline brand glyph because Lucide no longer ships brand icons.
 */
export function Icon({ name, className = "h-5 w-5", strokeWidth = 1.8 }: IconProps) {
  if (name === "Linkedin") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        aria-hidden="true"
        focusable="false"
      >
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
      </svg>
    );
  }

  const Cmp = iconMap[name];
  return <Cmp className={className} strokeWidth={strokeWidth} aria-hidden="true" focusable="false" />;
}
