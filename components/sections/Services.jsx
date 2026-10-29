import Link from "next/link";
import {
  FiArrowRight,
  FiCode,
  FiMonitor,
  FiPenTool,
  FiShoppingBag,
  FiTrendingUp,
} from "react-icons/fi";
import { services } from "@/data/site";
import ArrowLink from "@/components/ui/ArrowLink";
import Reveal from "@/components/ui/Reveal";
import styles from "./Services.module.css";

const icons = {
  monitor: FiMonitor,
  code: FiCode,
  cart: FiShoppingBag,
  pen: FiPenTool,
  chart: FiTrendingUp,
};

export default function Services() {
  return (
    <section
      className={styles.section}
      id="servicios"
      aria-labelledby="services-title"
    >
      <div className="container">
        <div className={styles.grid}>
          <Reveal className={styles.intro} distance={16}>
            <div className={styles.introBody}>
              <p className={styles.eyebrow}>Servicios</p>
              <h2 id="services-title" className={styles.title}>
                Descubre qué hacemos
              </h2>
              <p className={styles.text}>
                Nos ocupamos del diseño, del desarrollo y de todo lo que hay
                entre medias para que tú puedas ocuparte de tu negocio.
              </p>
            </div>
            <ArrowLink href="#contacto" tone="brick">
              Cuéntanos tu proyecto
            </ArrowLink>
          </Reveal>

          {services.map((service, index) => {
            const Icon = icons[service.icon];

            return (
              <Reveal
                key={service.title}
                id={service.slug}
                className={styles.card}
                delay={0.04 * (index + 1)}
                distance={16}
              >
                <div className={styles.cardBody}>
                  <span className={styles.icon} aria-hidden="true">
                    <Icon />
                  </span>
                  <h3 className={styles.cardTitle}>{service.title}</h3>
                  <p className={styles.cardText}>{service.description}</p>
                </div>
                <Link
                  href="#contacto"
                  className={styles.cardLink}
                  aria-label={`${service.cta}: ${service.title}`}
                >
                  {service.cta}
                  <FiArrowRight aria-hidden="true" />
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
