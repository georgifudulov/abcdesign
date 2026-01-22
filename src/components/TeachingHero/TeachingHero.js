import styles from "./TeachingHero.module.css";
import Image from "next/image";
import Chat from "../Chat/Chat";

export default function TeachingHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.left}>
        <h1 className={styles.title}>Обучения от начинаещи до напреднали</h1>
        <p className={styles.desc}>
          Цялостен и базиран на проекти курс, предназначен да ви помогне да
          получите мечтаната си позиция в Архитектурния бранш.
        </p>
        <div className={styles.imagecont}>
          <Image
            className={styles.image}
            alt=""
            src="/images/teachings_hero.jpg"
            fill
          />
        </div>
      </div>
      <div className={styles.right}>
        <div className={styles.chat}>
          {/* <Chat /> */}
        </div>
      </div>
    </section>
  );
}
