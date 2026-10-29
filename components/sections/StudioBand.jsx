import Logo from "@/components/brand/Logo";
import ArrowLink from "@/components/ui/ArrowLink";
import Reveal from "@/components/ui/Reveal";
import styles from "./StudioBand.module.css";

const disciplines = [
  { number: "01", label: "Diseño" },
  { number: "02", label: "Desarrollo" },
  { number: "03", label: "Tiendas" },
  { number: "04", label: "Contenido" },
];

export default function StudioBand() {
  return (
    <section className={styles.section} id="estudio" aria-labelledby="studio-title">
      <div className="container">
        <Reveal className={styles.panel} distance={24}>
          <div className={styles.brandSide}>
            <div className={styles.lockup}>
              <Logo large />
            </div>

            <p className={styles.statement}>
              Un estudio independiente para marcas que quieren crecer en lo
              digital sin perder su carácter.
            </p>

            <ul className={styles.disciplines} aria-label="Disciplinas del estudio">
              {disciplines.map((item) => (
                <li key={item.label} className={styles.discipline}>
                  <span className={styles.number}>{item.number}</span>
                  <span className={styles.label}>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.info}>
            <div className={styles.infoBody}>
              <p className={styles.eyebrow}>El estudio</p>
              <h2 id="studio-title" className={styles.title}>
                Diseño y código, sin atajos.
              </h2>
              <p className={styles.text}>
                Trabajamos de cerca contigo para construir una presencia
                digital coherente, rápida y fácil de mantener. Del primer
                boceto al último detalle.
              </p>
            </div>
            <ArrowLink href="#servicios" tone="charcoal">
              Nuestro enfoque
            </ArrowLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
