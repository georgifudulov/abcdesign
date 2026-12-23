import MainButton from "@/components/MainButton/MainButton";
import styles from "./CourseDetails.module.css";

const DETAILS = [
  {
    title: "Формати на обучение",
    desc: "Присъствено във Варна, онлайн на живо (за България и чужбина) и корпоративни обучения за проектантски екипи.",
  },
  {
    title: "Нива на подготовка",
    desc: "Ниво 1 (Начинаещи – основи на Revit и BIM) до Ниво 2 (Напреднали – фамилии, шаблони, Worksharing / ACC, Navisworks, Bexel Manager и Dynamo).",
  },
  {
    title: "График и продължителност",
    desc: "Гъвкав график — индивидуално или в малки групи, съобразен с нивото, свободното време и реалните проекти на участниците.",
  },
  {
    title: "Резултат и удостоверение",
    desc: "Работа с реални проектантски казуси, приложими веднага в практиката, удостоверение за преминато обучение и последваща консултация.",
  },
];

export default function CourseDetails() {
  return (
    <section
      className={styles.section}
      aria-label="Формат и структура на обученията"
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.heading}>Формат и структура на обученията</h2>
          <p className={styles.subheading}>
            Програмата се адаптира спрямо вашия опит и конкретните задачи на
            екипа ви
          </p>
        </div>

        <div className={styles.grid}>
          {DETAILS.map((item) => (
            <div key={item.title} className={styles.card}>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.desc}</p>
            </div>
          ))}
        </div>

        <div className={styles.cta}>
          <MainButton
            href="#contact"
            text="Поискайте програма и оферта"
            showArrow={true}
            asLink={true}
          />
        </div>
      </div>
    </section>
  );
}
