"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { gsap, SplitText, useGSAP } from "@/components/animation/gsap";
import styles from "./ProjectsCarousel.module.css";

export default function ProjectsCarousel({
  title,
  items,
  eyebrow,
  description,
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    dragFree: true,
  });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const rootRef = useRef(null);
  const titleRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(titleRef.current, {
          type: "chars",
          mask: "chars",
          aria: "auto",
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 84%",
            once: true,
          },
        });

        timeline
          .fromTo(
            split.chars,
            { yPercent: 112 },
            {
              yPercent: 0,
              duration: 0.8,
              stagger: 0.035,
              ease: "power4.out",
            },
            0
          )
          .fromTo(
            "[data-carousel-meta]",
            { autoAlpha: 0, y: 16 },
            { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08 },
            0.12
          )
          .fromTo(
            "[data-carousel-slide]",
            { autoAlpha: 0, y: 46 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.85,
              stagger: 0.075,
              ease: "power3.out",
            },
            0.2
          )
          .fromTo(
            "[data-carousel-media]",
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.05,
              stagger: 0.07,
              ease: "power3.inOut",
            },
            0.34
          );

        return () => split.revert();
      });

      return () => mm.revert();
    },
    { scope: rootRef }
  );

  useEffect(() => {
    if (!emblaApi) {
      return;
    }

    const updateControls = () => {
      setCanScrollPrev(emblaApi.canScrollPrev());
      setCanScrollNext(emblaApi.canScrollNext());
    };

    updateControls();
    emblaApi.on("select", updateControls);
    emblaApi.on("reInit", updateControls);

    return () => {
      emblaApi.off("select", updateControls);
      emblaApi.off("reInit", updateControls);
    };
  }, [emblaApi]);

  return (
    <div className={styles.root} ref={rootRef}>
      <header className={styles.header}>
        {eyebrow ? (
          <p className={styles.eyebrow} data-carousel-meta>
            {eyebrow}
          </p>
        ) : null}
        <h2 className={styles.title} ref={titleRef}>
          {title}
        </h2>
        {description ? (
          <p className={styles.description} data-carousel-meta>
            {description}
          </p>
        ) : null}
      </header>

      <div className={styles.viewport} ref={emblaRef}>
        <div className={styles.container}>
          {items.map((item) => (
            <div className={styles.slide} key={item.id} data-carousel-slide>
              <a
                className={styles.card}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visitar el sitio de ${item.title} (se abre en una nueva pestaña)`}
              >
                <Image
                  src={item.src}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 230px, 275px"
                  className={styles.backdrop}
                  aria-hidden="true"
                />
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 230px, 275px"
                  className={styles.image}
                  data-carousel-media
                />

                <div className={styles.cardFooter}>
                  <div className={styles.cardText}>
                    <p className={styles.category}>{item.category}</p>
                    <h3 className={styles.cardTitle}>{item.title}</h3>
                  </div>

                  <span className={styles.arrow} aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.control}
          onClick={() => emblaApi?.scrollPrev()}
          disabled={!canScrollPrev}
          aria-label="Ver proyectos anteriores"
        >
          <ArrowLeft aria-hidden="true" />
        </button>
        <button
          type="button"
          className={styles.control}
          onClick={() => emblaApi?.scrollNext()}
          disabled={!canScrollNext}
          aria-label="Ver más proyectos"
        >
          <ArrowRight aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
