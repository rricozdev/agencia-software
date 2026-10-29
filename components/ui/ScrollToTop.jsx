"use client";

import { useEffect, useRef, useState } from "react";
import { FiArrowUp } from "react-icons/fi";
import { useReducedMotion } from "framer-motion";
import styles from "./ScrollToTop.module.css";

const SCROLL_DURATION = 1000;

const easeInOutCubic = (progress) =>
  progress < 0.5
    ? 4 * progress * progress * progress
    : 1 - Math.pow(-2 * progress + 2, 3) / 2;

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const reduceMotion = useReducedMotion();
  const animationRef = useRef(null);
  const previousBehaviorRef = useRef("");

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > 480);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      document.documentElement.style.scrollBehavior = previousBehaviorRef.current;
    };
  }, []);

  const scrollToTop = () => {
    if (reduceMotion) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const root = document.documentElement;
    const startPosition = window.scrollY;
    const startTime = performance.now();

    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }

    previousBehaviorRef.current = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";

    const animate = (time) => {
      const progress = Math.min((time - startTime) / SCROLL_DURATION, 1);
      const easedProgress = easeInOutCubic(progress);

      window.scrollTo(0, startPosition * (1 - easedProgress));

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        root.style.scrollBehavior = previousBehaviorRef.current;
        animationRef.current = null;
      }
    };

    animationRef.current = requestAnimationFrame(animate);
  };

  return (
    <button
      type="button"
      className={`${styles.button} ${isVisible ? styles.visible : ""}`}
      onClick={scrollToTop}
      aria-label="Volver arriba"
      tabIndex={isVisible ? 0 : -1}
    >
      <FiArrowUp aria-hidden="true" />
    </button>
  );
}
