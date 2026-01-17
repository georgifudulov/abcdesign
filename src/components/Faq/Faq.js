import faq from "@/data/faq";
import styles from "./Faq.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";

export default function Faq() {
  return (
    <section id="faq" className={styles.section}>
      {faq.map((element, i) => (
        <details className={styles.details} key={i}>
          <summary className={styles.summary}>
            <span className={styles.span}>{element.question}</span>
            <div className={styles.icon}>
              <FontAwesomeIcon icon={faChevronRight} />
            </div>
          </summary>

          <div className={styles.answer}>{element.answer}</div>
        </details>
      ))}
    </section>
  );
}
