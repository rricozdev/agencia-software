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
            { autoAlpha: 0, clipPath: "inset(0% 0% 100% 0%)" },
            {
              autoAlpha: 1,
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.25,
              ease: "power4.inOut",
            },
            0
          )
          .fromTo(
            "[data-hero-line-mask]",
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.01, stagger: 0.06 },
            0.12
          )
          .fromTo(
            "[data-hero-line]",
            { yPercent: 118, rotate: 1.5 },
            {
              yPercent: 0,
              rotate: 0,
              duration: 1.05,
              stagger: 0.1,
              ease: "power4.out",
            },
            0.14
          )
          .fromTo(
            "[data-hero-item]",
            { autoAlpha: 0, y: 22 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              stagger: 0.1,
            },
            0.38
          );

        gsap.fromTo(
          imageRef.current,
          { yPercent: -3.5, scale: 1.06 },
          {
            yPercent: 3.5,
            scale: 1.06,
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
          yPercent: -7,
          opacity: 0.5,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        const magneticCta = sectionRef.current.querySelector("[data-magnetic]");

        if (magneticCta && window.matchMedia("(pointer: fine)").matches) {
          const moveX = gsap.quickTo(magneticCta, "x", {
            duration: 0.45,
            ease: "power3.out",
          });
          const moveY = gsap.quickTo(magneticCta, "y", {
            duration: 0.45,
            ease: "power3.out",
          });

          const handleMove = (event) => {
            const bounds = magneticCta.getBoundingClientRect();
            const offsetX = event.clientX - (bounds.left + bounds.width / 2);
            const offsetY = event.clientY - (bounds.top + bounds.height / 2);

            moveX(offsetX * 0.16);
            moveY(offsetY * 0.22);
          };

          const handleLeave = () => {
            moveX(0);
            moveY(0);
          };

          magneticCta.addEventListener("pointermove", handleMove);
          magneticCta.addEventListener("pointerleave", handleLeave);

          return () => {
            magneticCta.removeEventListener("pointermove", handleMove);
            magneticCta.removeEventListener("pointerleave", handleLeave);
            gsap.set(magneticCta, { clearProps: "transform" });
          };
        }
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

          <h1 id="hero-title" className={styles.title}>
            <span className={styles.line} data-hero-line-mask data-gsap-hidden>
              <span className={styles.lineInner} data-hero-line>
                Tu web tiene
              </span>
            </span>
            <span className={styles.line} data-hero-line-mask data-gsap-hidden>
              <span className={styles.lineInner} data-hero-line>
                un trabajo que hacer.
              </span>
            </span>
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
              data-magnetic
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
