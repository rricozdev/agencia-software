import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import { projects } from "@/data/site";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <section
      className={styles.section}
      id="proyectos"
      aria-labelledby="projects-title"
    >
      <div className="container">
        <Reveal className={styles.head}>
          <p className={styles.eyebrow}>Clientes</p>
          <h2 id="projects-title" className={styles.title}>
            Proyectos
          </h2>
          <p className={styles.intro}>
            Marcas que confían en Zenkro. Explora sus sitios para conocer cada
            proyecto.
          </p>
        </Reveal>

        <ul className={styles.list}>
          {projects.map((project, index) => (
            <Reveal
              as="li"
              key={project.id}
              className={styles.card}
              delay={0.05 * index}
              distance={16}
            >
              <a
                className={styles.cardLink}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visitar el sitio de ${project.title} (se abre en una nueva pestaña)`}
              >
                <article className={styles.cardInner}>
                  <div className={styles.visual}>
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 680px) 100vw, (max-width: 1080px) 55vw, 33vw"
                      className={styles.image}
                    />
                    <span className={styles.externalIcon} aria-hidden="true">
                      <FiArrowUpRight />
                    </span>
                  </div>

                  <div className={styles.info}>
                    <p className={styles.category}>{project.category}</p>
                    <h3 className={styles.projectTitle}>{project.title}</h3>
                    <p className={styles.description}>{project.description}</p>

                    <div className={styles.footer}>
                      <span className={styles.domain}>{project.domain}</span>
                      <span className={styles.visit}>
                        Visitar sitio
                        <span className={styles.visitIcon} aria-hidden="true">
                          <FiArrowUpRight />
                        </span>
                      </span>
                    </div>
                  </div>
                </article>
              </a>
            </Reveal>
          ))}
        </ul>

        <div className={styles.more}>
          <Button href="#contacto">Cuéntanos tu idea</Button>
        </div>
      </div>
    </section>
  );
}
