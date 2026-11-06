"use client";

import { useRef } from "react";
import Logo from "@/components/brand/Logo";
import ArrowLink from "@/components/ui/ArrowLink";
import { gsap, SplitText, useGSAP } from "@/components/animation/gsap";
import styles from "./StudioBand.module.css";

const disciplines = [
  { number: "01", label: "Diseño" },
  { number: "02", label: "Desarrollo" },
  { number: "03", label: "Tiendas" },
  { number: "04", label: "Contenido" },
];

export default function StudioBand() {
  const sectionRef = useRef(null);
  const panelRef = useRef(null);
  const statementRef = useRef(null);
  const titleRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const statement = SplitText.create(statementRef.current, {
          type: "lines",
          mask: "lines",
          aria: "auto",
          autoSplit: true,
        });
        const title = SplitText.create(titleRef.current, {
          type: "lines",
          mask: "lines",
          aria: "auto",
          autoSplit: true,
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: panelRef.current,
            start: "top 80%",
            once: true,
          },
        });

        timeline
          .fromTo(
            panelRef.current,
            { autoAlpha: 0, y: 28 },
            { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out" }
          )
          .fromTo(
            statement.lines,
            { yPercent: 110 },
            {
              yPercent: 0,
              duration: 0.9,
              stagger: 0.07,
              ease: "power4.out",
            },
            0.18
          )
          .fromTo(
            title.lines,
            { yPercent: 110 },
            {
              yPercent: 0,
              duration: 0.85,
              stagger: 0.07,
              ease: "power4.out",
            },
            0.3
          )
          .fromTo(
            "[data-discipline]",
            { autoAlpha: 0, y: 14 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.6,
              stagger: 0.07,
            },
            0.42
          )
          .fromTo(
            "[data-studio-copy]",
            { autoAlpha: 0, y: 14 },
            { autoAlpha: 1, y: 0, duration: 0.65 },
            0.45
          );

        return () => {
          statement.revert();
          title.revert();
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      id="estudio"
      aria-labelledby="studio-title"
    >
      <div className="container">
        <div ref={panelRef} className={styles.panel} data-gsap-hidden>
          <div className={styles.brandSide}>
            <div className={styles.lockup}>
              <Logo large />
            </div>

            <p ref={statementRef} className={styles.statement}>
              Un estudio independiente para marcas que quieren crecer en lo
              digital sin perder su carácter.
            </p>

            <ul
              className={styles.disciplines}
              aria-label="Disciplinas del estudio"
            >
              {disciplines.map((item) => (
                <li
                  key={item.label}
                  className={styles.discipline}
                  data-discipline
                  data-gsap-hidden
                >
                  <span className={styles.number}>{item.number}</span>
                  <span className={styles.label}>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.info}>
            <div className={styles.infoBody}>
              <p className={styles.eyebrow}>El estudio</p>
              <h2 id="studio-title" ref={titleRef} className={styles.title}>
                Diseño y código, sin atajos.
              </h2>
              <p className={styles.text} data-studio-copy data-gsap-hidden>
                Trabajamos de cerca contigo para construir una presencia
                digital coherente, rápida y fácil de mantener. Del primer
                boceto al último detalle.
              </p>
            </div>
            <ArrowLink href="#servicios" tone="sky">
              Nuestro enfoque
            </ArrowLink>
          </div>
        </div>
      </div>
    </section>
  );
}
