import servicesFaq from "@/data/faq";
import styles from "./Faq.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import JsonLd from "@/components/JsonLd/JsonLd";

export default function Faq({
  items = servicesFaq,
  heading = "Често задавани въпроси",
  subtitle = "",
}) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section id="faq" className={styles.section}>
      <JsonLd data={faqSchema} />
      <div className={styles.header}>
        <h2 className={styles.heading}>{heading}</h2>
        {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
      </div>

      <div className={styles.list}>
        {items.map((element, i) => (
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
      </div>
    </section>
  );
}
