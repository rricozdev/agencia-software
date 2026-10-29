import { values } from "@/data/site";
import ArrowLink from "@/components/ui/ArrowLink";
import Reveal from "@/components/ui/Reveal";
import styles from "./ValueCards.module.css";

export default function ValueCards() {
  return (
    <div className={`container ${styles.grid}`}>
      {values.map((value, index) => (
        <Reveal
          key={value.title}
          delay={index * 0.07}
          className={`${styles.card} ${styles[value.tone]}`}
        >
          <div className={styles.body}>
            <h2 className={styles.title}>{value.title}</h2>
            <p className={styles.text}>{value.description}</p>
          </div>
          <ArrowLink href={value.href} tone={value.tone} className={styles.link}>
            {value.cta}
          </ArrowLink>
        </Reveal>
      ))}
    </div>
  );
}
