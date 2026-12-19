import styles from "./LearnWhat.module.css";
import courses from "@/data/courses";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

export default function LearnWhat() {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>Какво преподаваме?</h2>
      <p className={styles.maindesc}>
        Обученията се провеждат в удобно за вас време по индивидуална програма и
        с продължителност, отговаряща на конкретните нужди и нивото на
        участниците.
      </p>
      <ul role="list" className={styles.grid}>
        {courses.map((name, id) => (
          <li key={id} className={styles.li}>
            <div className={styles.icon}>
              <FontAwesomeIcon icon={faCheck} />
            </div>
            <span className={styles.name}>{name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
