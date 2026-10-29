import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import styles from "./ArrowLink.module.css";

export default function ArrowLink({
  href = "#contacto",
  children,
  tone = "ink",
  className = "",
  ...rest
}) {
  return (
    <Link
      href={href}
      className={`${styles.link} ${styles[tone]} ${className}`}
      {...rest}
    >
      <span>{children}</span>
      <span className={styles.circle} aria-hidden="true">
        <FiArrowRight />
      </span>
    </Link>
  );
}
