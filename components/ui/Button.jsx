import Link from "next/link";
import { FiArrowDown, FiArrowRight } from "react-icons/fi";
import styles from "./Button.module.css";

export default function Button({
  href,
  children,
  variant = "dark",
  shape = "rect",
  icon = "arrow",
  uppercase = false,
  className = "",
  type = "button",
  ...rest
}) {
  const Icon = icon === false ? null : icon === "down" ? FiArrowDown : FiArrowRight;

  const classes = [
    styles.button,
    styles[variant],
    styles[shape],
    uppercase ? styles.uppercase : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span className={styles.label}>{children}</span>
      {Icon && (
        <span className={styles.icon} aria-hidden="true">
          <Icon />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}
