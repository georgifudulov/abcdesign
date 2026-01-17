import projects from "@/data/projects";
import { notFound } from "next/navigation";
import { React } from "next/dist/server/route-modules/app-page/vendored/rsc/entrypoints";
import styles from "./page.module.css";
import Featured from "@/components/Featured/Featured";
import Contact from "@/components/Contact/Contact";
import Schema from "@/components/Schema/Schema";
import Gallery from "@/components/Gallery/Gallery";
import Image from "next/image";


export default function ProjectPage({ params }) {
  const { category, project } = React.use(params);

  const currentCategory = projects.find((c) => c.slug === category);

  if (!currentCategory) {
    notFound();
  }

  const currentProject = currentCategory.allProjects.find(
    (p) => p.slug === project
  );

  if (!currentProject) {
    notFound();
  }

  return (
    <article className={styles.article}>
      <section className={styles.hero}>
        <div className={styles.headingbox}>
          <h1 className={styles.title}>{currentProject.title}</h1>
        </div>
        <img
          src={`/images/projects/${currentProject.main}`}
          alt={`${currentProject.title} image`}
          className={styles.image}
        />
      </section>
      <section className={styles.maindescription}>
        <p className={styles.maindesc}>{currentProject.description}</p>
      </section>

      <section className={styles.details}>
        <div className={styles.content}>
          <div className={styles.text}>
            <h4 className={styles.heading}>{currentProject.area} - РЗП</h4>
            <p className={styles.desc}>{currentProject.description2}</p>
          </div>
          <div className={styles.photo}>
            <Image
              src={`/images/projects/${currentProject.second}`}
              alt="project image"
              draggable="false"
              fill
              className={styles.secondaryimage}
            />
          </div>
        </div>
        <div className={styles.content}>
          <div className={styles.text}>
            <h4 className={styles.heading}>{currentProject.address}</h4>
            <p className={styles.desc}>{currentProject.description3}</p>
          </div>
          <div className={styles.photo}>
            <Image
              src={`/images/projects/${currentProject.third}`}
              alt="project image"
              draggable="false"
              fill
              className={styles.secondaryimage}
            />
          </div>
        </div>
      </section>
      {currentProject.schema && <Schema schemas={currentProject.schemas} />}
      {currentProject.gallery && <Gallery photos={currentProject.photos} />}
      <Featured />
      <Contact />
    </article>
  );
}
