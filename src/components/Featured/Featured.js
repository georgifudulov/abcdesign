import styles from "./Featured.module.css";
import featured from "@/data/featured";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";
import MainButton from "../MainButton/MainButton";
import Image from "next/image";

export default function Featured() {
  return (
    <section id="featured" className={styles.section}>
      <div className={styles.head}>
        <h2 className={styles.heading}>Скорошни Проекти</h2>
        <MainButton
          href="/projects"
          showArrow={true}
          text="Всички Проекти"
          asLink={true}
        />
      </div>
      <div className={styles.cards}>
        {featured.map((project) => (
          <a
            key={project.id}
            className={styles.project}
            id={project.id}
            href={`/projects/${project.slug}`}
          >
            {/* <img src={project.img}/> */}
            <Image
              src={`/images/projects/${project.photo}`}
              draggable={false}
              alt={project.title}
              className={styles.image}
              fill
              sizes="(max-width: 850px) 100vw, (max-width: 1200px) 50vw, 45vw"
            />
            <div className={styles.projecticon}>
              <FontAwesomeIcon icon={faArrowUp} />
            </div>
            <div className={styles.alltags}>
              {project.tags.map((tag, i) => (
                <span key={i} className={styles.tag}>
                  #{tag}
                </span>
              ))}
            </div>
            <h4 className={styles.title}>{project.title}</h4>
            <p className={styles.desc}>{project.description}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
