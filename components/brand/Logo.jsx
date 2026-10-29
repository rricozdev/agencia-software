import Link from "next/link";
import styles from "./Logo.module.css";

export default function Logo({
  light = false,
  large = false,
  className = "",
}) {
  return (
    <span
      className={`${styles.logo} ${light ? styles.light : ""} ${
        large ? styles.large : ""
      } ${className}`}
    >
      <svg
        className={styles.mark}
        viewBox="0 0 34 30"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M3 13.5 31 2 20.5 28 14.5 17.5 3 13.5Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M14.5 17.5 31 2"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          className={styles.fold}
          d="M14.5 17.5 12.2 24.8"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
      <span className={styles.word} aria-hidden="true">
        ZENKR<span className={styles.accent}>O</span>
      </span>
      <span className="visuallyHidden">Zenkro</span>
    </span>
  );
}

export function LogoLink({ light = false, large = false, className = "" }) {
  return (
    <Link
      href="#inicio"
      className={`${styles.logoLink} ${light ? styles.light : ""} ${className}`}
      aria-label="Zenkro, volver al inicio"
    >
      <Logo light={light} large={large} />
    </Link>
  );
}
