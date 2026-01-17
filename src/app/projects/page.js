import projects from "@/data/projects";
import Link from "next/link";
import styles from "./page.module.css";
import MainButton from "@/components/MainButton/MainButton";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";

export default function ProjectsPage() {
  return (
    <section className={styles.wrapper}>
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
                alt={`${project.title} image`}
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
