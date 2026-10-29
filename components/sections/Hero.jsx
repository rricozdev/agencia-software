"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import Button from "@/components/ui/Button";
import ValueCards from "./ValueCards";
import styles from "./Hero.module.css";

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const fadeUp = (delay) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease },
        };

  return (
    <section className={styles.hero} id="inicio" aria-labelledby="hero-title">
      <div className={styles.media}>
        <motion.div
          className={styles.imageWrap}
          initial={reduceMotion ? false : { opacity: 0, scale: 1.035 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease }}
        >
          <Image
            src="/bg.webp"
            alt="Ilustración de un avión de papel dorado volando entre nubes sobre un cielo azul"
            fill
            priority
            sizes="100vw"
            quality={90}
            className={styles.image}
          />
        </motion.div>
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <motion.p className={styles.eyebrow} {...fadeUp(0.05)}>
            Estudio de diseño y desarrollo web
          </motion.p>

          <motion.h1 id="hero-title" className={styles.title} {...fadeUp(0.12)}>
            <span>Tu web tiene</span>{" "}
            <span>un trabajo que hacer.</span>
          </motion.h1>

          <motion.p className={styles.lead} {...fadeUp(0.22)}>
            Diseñamos y desarrollamos experiencias digitales que convierten
            visitas en clientes y hacen crecer tu negocio.
          </motion.p>

          <motion.div className={styles.actions} {...fadeUp(0.32)}>
            <Button
              href="#servicios"
              shape="pill"
              icon="down"
              uppercase
              className={styles.cta}
            >
              Empieza tu proyecto
            </Button>
          </motion.div>
        </div>
      </div>

      <div className={styles.cards}>
        <ValueCards />
      </div>
    </section>
  );
}
