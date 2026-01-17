import styles from "./Stats.module.css";
import statistics from "@/data/statistics";

export default function Stats() {
  return (
    <section className={styles.section} id="stats">
      <p className={styles.header}>Нашата Статистика</p>
      <h2 className={styles.heading}>
        Нашите постижения и опит отразяват ангажиментът ни към качество,
        безопасност и удовлетвореност на клиентите
      </h2>
      <div className={styles.stats}>
        {statistics.map((element, i) => (
          <div className={styles.statistic} key={i}>
            <span className={styles.number}>{element.number}{element.sign}</span>
            <p className={styles.title}>{element.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
