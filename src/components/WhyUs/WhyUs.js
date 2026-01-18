import styles from "./WhyUs.module.css";

export default function WhyUs() {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>Защо ние?</h2>
      <p className={styles.desc}>
        АВС – Дизайн ЕООД е проектантско бюро с дългогодишен опит в
        проектирането на индивидуални и многофамилни жилищни сгради, както и
        обществени и търговски обекти. Залагаме на отговорен подход,
        професионализъм и решения с дългосрочна стойност, съобразени с контекста
        на Варна и региона.
      </p>

      <div className={styles.allcards}>
        <div className={styles.card}>
          <div className={styles.titlebox}>
            <h3 className={styles.title}>Подход</h3>
          </div>
          <p className={styles.text}>
            Всеки проект се разработва според конкретните нужди на клиента,
            характеристиките на терена и функционалните изисквания, без
            универсални шаблони и компромиси.
          </p>
        </div>

        <div className={styles.card}>
          <div className={styles.titlebox}>
            <h3 className={styles.title}>Опит</h3>
          </div>
          <p className={styles.text}>
            С над 110 реализирани и въведени в експлоатация обекта – жилищни,
            търговски, хотелски и медицински – гарантираме сигурни и работещи
            проектантски решения.
          </p>
        </div>

        <div className={styles.card}>
          <div className={styles.titlebox}>
            <h3 className={styles.title}>Детайли</h3>
          </div>
          <p className={styles.text}>
            От концепцията до работните чертежи обръщаме внимание на всеки
            детайл, осигурявайки функционалност, естетика и коректна реализация
            на проекта.
          </p>
        </div>

        <div className={styles.card}>
          <div className={styles.titlebox}>
            <h3 className={styles.title}>Технологии</h3>
          </div>
          <p className={styles.text}>
            Работим с модерни проектантски инструменти и BIM технологии, които
            позволяват по-добра координация, контрол на процеса и високо
            качество на крайния резултат.
          </p>
        </div>
      </div>
    </section>
  );
}
