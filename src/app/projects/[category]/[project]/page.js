import projects from "@/data/projects";
import { notFound } from "next/navigation";
import { React } from "next/dist/server/route-modules/app-page/vendored/rsc/entrypoints";
import styles from "./page.module.css";
import Featured from "@/components/Featured/Featured";
import Contact from "@/components/Contact/Contact";
import Slider from "@/components/Slider/Slider";
import MainButton from "@/components/MainButton/MainButton";
import ProjectsMap from "@/components/ProjectsMap/ProjectsMap";
import ImagePreview from "@/components/ImagePreview/ImagePreview";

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
        {/* <Slider images={currentProject.photos} /> */}
        <ImagePreview images={currentProject.photos} />
      </section>
      <h1 className={styles.heading}>{currentProject.title}</h1>
      <section className={styles.details}>
        <p className={styles.desc}>{currentProject.description}</p>
        {currentProject.address && (
          <p className={styles.desc}>Локация: {currentProject.address}</p>
        )}
        {currentProject.year && (
          <p className={styles.desc}>Времетраене: {currentProject.year}</p>
        )}
        {currentProject.area2 && (
          <p className={styles.desc}>ЗП: {currentProject.area2}</p>
        )}
        {currentProject.area && (
          <p className={styles.desc}>РЗП: {currentProject.area}</p>
        )}
        {currentProject.contractor && (
          <p className={styles.desc}>Възложител: {currentProject.contractor}</p>
        )}
        <MainButton
          href={`/projects/${currentCategory.slug}`}
          text={`Всички ${currentCategory.title}`}
          showArrow={true}
          asLink={true}
        />
      </section>
      <Featured />
      {/* <ProjectsMap /> */}
      <Contact />
    </article>
  );
}
