import Image from "next/image";
import styles from "./Info.module.css";
import MainButton from "../MainButton/MainButton";

export default function Info() {
  return (
    <section id="info" className={styles.section}>
      <div className={styles.content}>
        <div className={styles.text}>
          <h4 className={styles.heading}>
            Архитектура с мисъл за дългосрочна стойност
          </h4>
          <p className={styles.desc}>
            Проектираме с фокус върху функционалността, устойчивостта и реалните
            нужди на обитателите. За нас качествената архитектура не е въпрос на
            показност, а на добре обмислени решения, които работят във времето и
            допринасят за по-добра среда на живот.
          </p>

          <MainButton
            href="/about"
            showArrow={true}
            text="За Нас"
            asLink={true}
          />
        </div>
        <div className={styles.photo}>
          <Image src="/images/garden_home.jpg" fill className={styles.image} alt="family house image"/>
        </div>
      </div>
      <div className={styles.content}>
        <div className={styles.text}>
          <h4 className={styles.heading}>
            Обучения, базирани на проектантска практика
          </h4>
          <p className={styles.desc}>
            Предлагаме професионални обучения по Revit и BIM, изградени върху
            практически опит от реални проекти. Целта ни е да предадем работещи
            знания и утвърдени процеси, които архитектите могат директно да
            приложат в ежедневната си проектантска дейност.
          </p>

          <MainButton
            href="/teachings"
            showArrow={true}
            text="Обучения"
            asLink={true}
          />
        </div>
        <div className={styles.photo}>
          <Image src="/images/teachings_laptop.jpg" fill className={styles.image} alt="teachings image"/>
        </div>
      </div>
    </section>
  );
}
