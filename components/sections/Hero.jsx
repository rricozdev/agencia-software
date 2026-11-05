"use client";

import { useRef } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { gsap, useGSAP } from "@/components/animation/gsap";
import ValueCards from "./ValueCards";
import styles from "./Hero.module.css";

export default function Hero() {
  const sectionRef = useRef(null);
  const mediaRef = useRef(null);
  const imageRef = useRef(null);
  const copyRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          defaults: { ease: "power3.out" },
        });

        timeline
          .fromTo(
            mediaRef.current,
            { autoAlpha: 0, scale: 1.04 },
            { autoAlpha: 1, scale: 1, duration: 1.4 },
            0
          )
          .fromTo(
            "[data-hero-item]",
            { autoAlpha: 0, y: 26 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
              stagger: 0.12,
            },
            0.18
          );

        gsap.fromTo(
          imageRef.current,
          { yPercent: -4, scale: 1.08 },
          {
            yPercent: 4,
            scale: 1.08,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );

        gsap.to(copyRef.current, {
          yPercent: -8,
          opacity: 0.45,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(
          [mediaRef.current, imageRef.current, copyRef.current, "[data-hero-item]"],
          { clearProps: "all" }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className={styles.hero}
      id="inicio"
      aria-labelledby="hero-title"
    >
      <div className={styles.media}>
        <div ref={mediaRef} className={styles.imageWrap} data-gsap-hidden>
          <Image
            ref={imageRef}
            src="/background.webp"
            alt="Ilustración de un cohete de papel dorado volando entre nubes sobre un cielo azul"
            fill
            priority
            sizes="100vw"
            quality={90}
            className={styles.image}
          />
        </div>
      </div>

      <div className={`container ${styles.inner}`}>
        <div ref={copyRef} className={styles.copy}>
          <p className={styles.eyebrow} data-hero-item data-gsap-hidden>
            Estudio de diseño y desarrollo web
          </p>

          <h1
            id="hero-title"
            className={styles.title}
            data-hero-item
            data-gsap-hidden
          >
            <span>Tu web tiene</span> <span>un trabajo que hacer.</span>
          </h1>

          <p className={styles.lead} data-hero-item data-gsap-hidden>
            Diseñamos y desarrollamos experiencias digitales que convierten
            visitas en clientes y hacen crecer tu negocio.
          </p>

          <div className={styles.actions} data-hero-item data-gsap-hidden>
            <Button
              href="#servicios"
              shape="pill"
              icon="down"
              uppercase
              className={styles.cta}
            >
              Empieza tu proyecto
            </Button>
          </div>
        </div>
      </div>

      <div className={styles.cards}>
        <ValueCards />
      </div>
    </section>
  );
}
