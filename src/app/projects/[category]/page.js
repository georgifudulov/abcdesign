import projects from "@/data/projects";
import { notFound } from "next/navigation";
import { React } from "next/dist/server/route-modules/app-page/vendored/rsc/entrypoints";
import Link from "next/link";
import styles from "./page.module.css";
import MainButton from "@/components/MainButton/MainButton";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarDays,
  faRulerCombined,
  faLocationDot,
  faArrowUp,
} from "@fortawesome/free-solid-svg-icons";

export default function CategoryPage({ params }) {
  const { category } = React.use(params);
  const project = projects.find((project) => project.slug === category);
  if (!project) {
    notFound();
  }

  return (
    <section className={styles.wrapper}>
      <div className={styles.header}>
        <h1 className={styles.heading}>{project.title}</h1>
        <MainButton
          href="/projects"
          text="Проекти"
          asLink={true}
          showArrow={true}
        />
      </div>
      <ul role="list" className={styles.list}>
        {project.allProjects.map((data) => (
          <li key={data.id} className={styles.li}>
            <Link
              href={`/projects/${project.slug}/${data.slug}`}
              className={styles.card}
            >
              <img
                src={`/images/projects/${data.main}`}
                alt={`${data.title} image`}
                className={styles.image}
                draggable="false"
              />
              <div className={styles.text}>
                <h2 className={styles.title}>{data.title}</h2>
                <div className={styles.attr}>
                  <FontAwesomeIcon icon={faLocationDot} />
                  <p className={styles.location}>{data.address}</p>
                </div>
                <div className={styles.attr}>
                  <FontAwesomeIcon icon={faCalendarDays} />
                  <p className={styles.type}>{data.year}</p>
                </div>
                <div className={styles.attr}>
                  <FontAwesomeIcon icon={faRulerCombined} />
                  <p className={styles.area}>{data.area}</p>
                </div>
              </div>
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
