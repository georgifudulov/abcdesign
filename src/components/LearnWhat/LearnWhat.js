import styles from "./LearnWhat.module.css";
import courses from "@/data/courses";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

export default function LearnWhat() {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>Какво ще научите?</h2>
      <p className={styles.maindesc}>
        Обученията се провеждат в удобно за вас време по индивидуална програма и
        с продължителност отговаряща на конкретните нужди и нивото на
        участниците.
      </p>
      <div className={styles.grid}>
        {courses.map((element) => (
          <div className={styles.card} key={element.id}>
            <div className={styles.coursegroupbox}>
              <h3 className={styles.coursegroup}>{element.group}</h3>
            </div>
            <p className={styles.coursedesc}>{element.description}</p>
            <ul role="list" className={styles.list}>
              {element.courses.map((coursename, i) => (
                <li className={styles.li} key={i}>
                  <div className={styles.icon}>
                    <FontAwesomeIcon icon={faCheck} />
                  </div>
                  <h4 className={styles.coursename}>{coursename}</h4>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
