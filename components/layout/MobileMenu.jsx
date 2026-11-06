"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FiArrowRight, FiX } from "react-icons/fi";
import { navLinks } from "@/data/site";
import Logo from "@/components/brand/Logo";
import styles from "./MobileMenu.module.css";

export default function MobileMenu({ onClose, returnFocus }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const restoreFocusRef = useRef(true);
  const reduceMotion = useReducedMotion();

  const handleNavigate = () => {
    restoreFocusRef.current = false;
    onClose();
  };

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const getFocusable = () =>
      Array.from(
        panelRef.current?.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ) || []
      );

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = getFocusable();
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (restoreFocusRef.current) {
        returnFocus?.current?.focus({ preventScroll: true });
      }
    };
  }, [onClose, returnFocus]);

  return (
    <motion.div
      id="mobile-menu"
      ref={panelRef}
      className={styles.overlay}
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-label="Menú de navegación"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0.01 : 0.25, ease: "easeOut" }}
    >
      <div className={styles.top}>
        <Logo />
        <button
          ref={closeRef}
          type="button"
          className={styles.close}
          onClick={onClose}
          aria-label="Cerrar menú"
        >
          <FiX aria-hidden="true" />
        </button>
      </div>

      <nav className={styles.nav} aria-label="Navegación móvil">
        <ul>
          {navLinks.map((link, index) => (
            <motion.li
              key={link.href}
              className={styles.item}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: reduceMotion ? 0 : 0.08 + index * 0.055,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Link href={link.href} className={styles.link} onClick={handleNavigate}>
                <span className={styles.number}>0{index + 1}</span>
                <span>{link.label}</span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </nav>

      <div className={styles.bottom}>
        <p className={styles.note}>Diseño y desarrollo web con criterio técnico y atención al detalle.</p>
        <Link href="#contacto" className={styles.contact} onClick={handleNavigate}>
          Hablemos de tu proyecto
          <FiArrowRight aria-hidden="true" />
        </Link>
      </div>
    </motion.div>
  );
}
