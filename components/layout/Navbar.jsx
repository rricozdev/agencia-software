"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiMenu } from "react-icons/fi";
import { navLinks } from "@/data/site";
import { LogoLink } from "@/components/brand/Logo";
import Button from "@/components/ui/Button";
import MobileMenu from "./MobileMenu";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButtonRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const closeMenu = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
        <motion.div
          className={`container ${styles.inner}`}
          initial={reduceMotion ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <nav className={styles.desktopNav} aria-label="Navegación principal">
            <ul className={styles.navList}>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a className={styles.navLink} href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            className={styles.menuButton}
            aria-label="Abrir menú de navegación"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen(true)}
          >
            <FiMenu aria-hidden="true" />
          </button>

          <div className={styles.brand}>
            <LogoLink />
          </div>

          <div className={styles.cta}>
            <Button href="#contacto" className={styles.navCta} icon={false}>
              Hablemos
            </Button>
          </div>
        </motion.div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <MobileMenu
            key="mobile-menu"
            onClose={closeMenu}
            returnFocus={menuButtonRef}
          />
        )}
      </AnimatePresence>
    </>
  );
}
