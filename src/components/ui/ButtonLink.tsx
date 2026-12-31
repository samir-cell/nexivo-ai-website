import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Icon } from "./Icon";
import type { IconName } from "../../lib/icons";

type Variant = "primary" | "dark" | "outline" | "onAccent";
type Size = "sm" | "md" | "lg";

type ButtonLinkProps = {
  to: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  icon?: IconName;
  iconPosition?: "left" | "right";
  ariaLabel?: string;
  onClick?: () => void;
};

const variantClasses: Record<Variant, string> = {
  primary: "btn-primary",
  dark: "btn-dark",
  outline: "btn-outline",
  onAccent: "btn-on-accent",
};

const sizeClasses: Record<Size, string> = {
  sm: "btn-sm",
  md: "",
  lg: "btn-lg",
};

/**
 * Renders an internal link, in-page anchor or external link with button styling.
 * Internal routes use React Router so navigation stays instant.
 */
export function ButtonLink({
  to,
  children,
  variant = "primary",
  size = "md",
  className = "",
  icon,
  iconPosition = "right",
  ariaLabel,
  onClick,
}: ButtonLinkProps) {
  const classes = `btn ${variantClasses[variant]} ${sizeClasses[size]} ${className}`.trim();
  const iconElement = icon ? (
    <Icon name={icon} className="h-[1.05rem] w-[1.05rem]" strokeWidth={2} />
  ) : null;

  const content = (
    <>
      {icon && iconPosition === "left" ? iconElement : null}
      <span>{children}</span>
      {icon && iconPosition === "right" ? iconElement : null}
    </>
  );

  if (to.startsWith("/")) {
    return (
      <Link to={to} className={classes} aria-label={ariaLabel} onClick={onClick}>
        {content}
      </Link>
    );
  }

  const isSpecialProtocol = to.startsWith("#") || to.startsWith("mailto:") || to.startsWith("tel:");
  return (
    <a
      href={to}
      className={classes}
      aria-label={ariaLabel}
      onClick={onClick}
      {...(isSpecialProtocol ? {} : { target: "_blank", rel: "noopener noreferrer" })}
    >
      {content}
    </a>
  );
}
