import { notFound } from "next/navigation";
import styles from "./page.module.css";
import Featured from "@/components/Featured/Featured";
import Contact from "@/components/Contact/Contact";
import MainButton from "@/components/MainButton/MainButton";
import ImagePreview from "@/components/ImagePreview/ImagePreview";
import { getProject, getCategory } from "@/lib/helper";
import JsonLd from "@/components/JsonLd/JsonLd";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const project = getProject(resolvedParams.category, resolvedParams.project);
  const category = getCategory(resolvedParams.category);

  if (!project) {
    return {
      title: "Проекти",
    };
  }

  return {
    title: `${project.title} проект от ABC Дизайн`,
    description: `Проект ${project.title} в категория ${category.title}, реализиран от ABC Дизайн.`,
    openGraph: {
      title: `${project.title} проект`,
      description: `${project.title} реализиран архитектурно студио ABC Дизайн в категория ${category.title}`,
    },
  };
}

export default async function ProjectPage({ params }) {
  const resolvedParams = await params;
  const project = getProject(resolvedParams.category, resolvedParams.project);
  const category = getCategory(resolvedParams.category);

  if (!category || !project) {
    notFound();
  }

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    image: project.photos.map((photo) => `https://www.abcdesign.bg${photo}`),
    dateCreated: project.year?.split(" - ")[0],
    locationCreated: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: project.address,
        addressLocality: "Варна",
        addressCountry: "BG",
      },
    },
    creator: {
      "@type": "Organization",
      "@id": "https://www.abcdesign.bg/#official",
      name: "ABC Дизайн",
    },
    isPartOf: {
      "@type": "CollectionPage",
      "@id": `https://www.abcdesign.bg/projects/${category.slug}/#collection`,
      name: category.title,
      url: `https://www.abcdesign.bg/projects/${category.slug}`,
    },
    genre: category.title,
    keywords: "BIM, Revit, Sustainable Design, Modern Architecture",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.abcdesign.bg/projects/${category.slug}/${project.slug}`,
    },
  };

  const breadcrumbsSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Проекти",
        item: "https://www.abcdesign.bg/projects",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: category.title,
        item: `https://www.abcdesign.bg/projects/${category.slug}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `https://www.abcdesign.bg/projects/${category.slug}/${project.slug}`,
      },
    ],
  };

  return (
    <article className={styles.article}>
      <JsonLd data={projectSchema} />
      <JsonLd data={breadcrumbsSchema} id="breadcrumbs-schema" />
      <section className={styles.slider}>
        <ImagePreview images={project.photos} />
      </section>
      <h1 className={styles.heading}>{project.title}</h1>
      <section className={styles.details}>
        <p className={styles.desc}>{project.description}</p>
        {project.address && (
          <p className={styles.desc}>Локация: {project.address}</p>
        )}
        {project.year && (
          <p className={styles.desc}>Времетраене: {project.year}</p>
        )}
        {project.area2 && <p className={styles.desc}>ЗП: {project.area2}</p>}
        {project.area && <p className={styles.desc}>РЗП: {project.area}</p>}
        {project.contractor && (
          <p className={styles.desc}>Възложител: {project.contractor}</p>
        )}
        <MainButton
          href={`/projects/${category.slug}`}
          text={`Всички ${category.title}`}
          showArrow={true}
          asLink={true}
        />
      </section>
      <Featured />
      <Contact />
    </article>
  );
}
