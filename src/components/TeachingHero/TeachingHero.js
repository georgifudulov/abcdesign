import styles from "./TeachingHero.module.css";
import Image from "next/image";
import MainButton from "../MainButton/MainButton";

export default function TeachingHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.left}>
        <h1 className={styles.title}>Обучения по Revit и BIM – присъствено и онлайн</h1>
        <p className={styles.desc}>
          Цялостен и базиран на проекти курс от начинаещи до напреднали
          (Ревит и БИМ), предназначен да ви помогне да получите мечтаната си
          позиция в Архитектурния бранш.
        </p>
        <div style={{ marginTop: "1.25rem" }}>
          <MainButton
            href="#contact"
            text="Заявете обучение"
            showArrow={true}
            asLink={true}
          />
        </div>
      </div>
      <div className={styles.imagecont}>
        <Image
          className={styles.image}
          alt="Обучения по Revit и BIM (Ревит и БИМ) – ABC Дизайн"
          src="/images/teachings_hero.jpg"
          fill
          priority
          sizes="(max-width: 900px) 100vw, 50vw"
        />
      </div>
    </section>
  );
}
