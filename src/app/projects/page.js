import projects from "@/data/projects";
import Link from "next/link";
import styles from "./page.module.css";
import MainButton from "@/components/MainButton/MainButton";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";
import JsonLd from "@/components/JsonLd/JsonLd";

export const metadata = {
  title: "Проекти – Архитектурно и BIM проектиране във Варна",
  description:
    "Категории архитектурни и BIM (БИМ) проекти, реализирани от ABC Дизайн във Варна.",
};

export default function ProjectsPage() {
  const allProjectsSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Архитектурни проекти",
    description: "Категории архитектурни проекти от ABC Дизайн",
    itemListElement: projects.map((category) => ({
      "@type": "ListItem",
      position: category.id + 1,
      url: `https://www.abcdesign.bg/projects/${category.slug}`,
      item: {
        "@type": "CollectionPage",
        name: category.title,
        description: `Проекти в категория ${category.title}`,
      },
    })),
  };

  return (
    <section className={styles.wrapper}>
      <JsonLd data={allProjectsSchema} />
      <div className={styles.header}>
        <h1 className={styles.heading}>Категории</h1>
        <MainButton
          href="/services"
          text="Услуги"
          asLink={true}
          showArrow={true}
        />
      </div>
      <ul role="list" className={styles.list}>
        {projects.map((project) => (
          <li key={project.id} className={styles.li}>
            <Link href={`/projects/${project.slug}`} className={styles.card}>
              <img
                src={`/images/projects/${project.image}`}
                alt={`${project.title} – ABC Дизайн Варна`}
                className={styles.image}
                draggable="false"
              />
              <h2 className={styles.name}>{project.title}</h2>
              <div className={styles.projecticon}>
                <FontAwesomeIcon icon={faArrowUp} />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
