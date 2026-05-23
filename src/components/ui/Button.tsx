import Link from "next/link";
import styles from "./Button.module.css";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  style?: React.CSSProperties;
}

export default function Button({
  variant = "primary",
  size = "md",
  href,
  icon,
  children,
  className = "",
  onClick,
  type = "button",
  style,
}: ButtonProps) {
  const variantClass = {
    primary: styles.buttonPrimary,
    secondary: styles.buttonSecondary,
    outline: styles.buttonOutline,
    ghost: styles.buttonGhost,
  }[variant];

  const sizeClass = {
    sm: styles.sm,
    md: styles.md,
    lg: styles.lg,
  }[size];

  const content = (
    <>
      {icon && <span className={styles.icon}>{icon}</span>}
      {children}
      <span className={styles.arrow}>→</span>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={`${styles.button} ${variantClass} ${sizeClass} ${className}`}
        style={style}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      onClick={onClick}
      type={type}
      className={`${styles.button} ${variantClass} ${sizeClass} ${className}`}
      style={style}
    >
      {content}
    </button>
  );
}
