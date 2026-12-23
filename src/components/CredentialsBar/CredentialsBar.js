import Link from "next/link";
import styles from "./CredentialsBar.module.css";

const CREDENTIALS = [
  {
    title: "ВСУ „Черноризец Храбър“",
    subtitle: "Преподавател и лектор по BIM и Autodesk Revit",
    href: "https://www.vfu.bg",
    external: true,
  },
  {
    title: "ЕЦИХ в сектор строителство (EDIH)",
    subtitle: "Лектор по „BIM с Autodesk Revit“ – Ниво 1 и Ниво 2",
    href: "https://www.edih-construction.bg",
    external: true,
  },
  {
    title: "УАСГ – София & КАБ",
    subtitle: "Магистър архитект, професионални доклади за Revit и Dynamo",
    href: "https://kab.bg/core/wp-content/uploads/2024/04/Revit-And-Dynamo-PPP.pdf",
    external: true,
  },
  {
    title: "Научни публикации & BEM",
    subtitle: "Доклади в ArCivE, СУБ – Варна и ResearchGate",
    href: "https://www.researchgate.net/publication/358487977_Building_energy_modeling_BEM_of_cultural_heritage_Case_study_28_Dragoman_St_Varna_Bulgaria",
    external: true,
  },
  {
    title: "Над 20 години практика (от 2006 г.)",
    subtitle: "110+ реализирани проекта в България и международни BIM консултации",
    href: "/about",
    external: false,
  },
];

export default function CredentialsBar() {
  return (
    <section
      className={styles.section}
      aria-label="Академично и професионално признание"
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.heading}>
            Академично и професионално признание
          </h2>
          <p className={styles.subheading}>
            Практически опит, университетско преподаване и сертифицирани BIM
            програми с арх. Веселин Василев
          </p>
        </div>

        <div className={styles.grid}>
          {CREDENTIALS.map((item) =>
            item.external ? (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.card}
              >
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDesc}>{item.subtitle}</p>
              </a>
            ) : (
              <Link key={item.title} href={item.href} className={styles.card}>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDesc}>{item.subtitle}</p>
              </Link>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
