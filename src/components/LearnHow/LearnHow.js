import styles from "./LearnHow.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleDot } from "@fortawesome/free-regular-svg-icons";

export default function LearnHow() {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>Как ще го научите?</h2>
      <p className={styles.maindesc}>
        Обученията са структурирани така, че да ви преведат през целия процес –
        от основните принципи до прилагането им в реална проектантска среда.
        Фокусът е върху практически умения, а не върху суха теория.
      </p>

      <div className={styles.row}>
        <div className={styles.item}>
          <h3 className={styles.title}>Работа с реални примери</h3>
          <p className={styles.desc}>
            Ще работите с реални проектантски казуси и модели, базирани на
            действителни обекти, което ви позволява да разберете логиката и
            последователността на процеса.
          </p>
          <div className={styles.icon}>
            <FontAwesomeIcon icon={faCircleDot} />
          </div>
        </div>

        <div className={styles.item}>
          <h3 className={styles.title}>Стъпка по стъпка</h3>
          <p className={styles.desc}>
            Материалът се представя поетапно – от основни настройки и моделиране
            до по-сложни детайли и координация, без прескачане на важни етапи.
          </p>
          <div className={styles.icon}>
            <FontAwesomeIcon icon={faCircleDot} />
          </div>
        </div>

        <div className={styles.item}>
          <h3 className={styles.title}>Приложимо знание</h3>
          <p className={styles.desc}>
            Усвоените умения могат веднага да се прилагат в ежедневната практика
            – при изготвяне на проекти, координация с колеги и оптимизация на
            проектантския процес.
          </p>
          <div className={styles.icon}>
            <FontAwesomeIcon icon={faCircleDot} />
          </div>
        </div>
      </div>
    </section>
  );
}
