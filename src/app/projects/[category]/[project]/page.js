import projects from "@/data/projects";
import { notFound } from "next/navigation";
import { React } from "next/dist/server/route-modules/app-page/vendored/rsc/entrypoints";
import styles from "./page.module.css";
import Featured from "@/components/Featured/Featured";
import Contact from "@/components/Contact/Contact";
import Image from "next/image";
import Slider from "@/components/Slider/Slider";

export default function ProjectPage({ params }) {
  const { category, project } = React.use(params);

  const currentCategory = projects.find((c) => c.slug === category);

  if (!currentCategory) {
    notFound();
  }

  const currentProject = currentCategory.allProjects.find(
    (p) => p.slug === project,
  );

  if (!currentProject) {
    notFound();
  }

  return (
    <article className={styles.article}>
      <section className={styles.slider}>
        <Slider images={currentProject.photos} />
      </section>
      <h1 className={styles.heading}>{currentProject.title}</h1>
      <section className={styles.stats}>
        <span className={styles.attr}>РЗП: {currentProject.area}</span>
        <span className={styles.attr}>Година: {currentProject.year}</span>
        <span className={styles.attr}>Локация: {currentProject.address}</span>
      </section>
      <section className={styles.details}>
        {currentProject.description.map((el, i) => (
          <p key={i} className={styles.desc}>
            {el}
          </p>
        ))}
      </section>
      {/* {currentProject.schema && <Schema schemas={currentProject.schemas} />}
      {currentProject.gallery && <Gallery photos={currentProject.photos} />} */}
      <Featured />
      <Contact />
    </article>
  );
}
