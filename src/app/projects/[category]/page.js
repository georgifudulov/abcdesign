import { notFound } from "next/navigation";
import Link from "next/link";
import styles from "./page.module.css";
import MainButton from "@/components/MainButton/MainButton";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarDays,
  faLocationDot,
  faArrowUp,
} from "@fortawesome/free-solid-svg-icons";
import { getCategory } from "@/lib/helper";
import JsonLd from "@/components/JsonLd/JsonLd";

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const category = getCategory(resolvedParams.category);

  if (!category) {
    return {
      title: "Проекти",
    };
  }

  return {
    title: `${category.title} проекти`,
    description: `Разгледайте реализирани проекти в категория ${category.title} от ABC Дизайн.`,
    openGraph: {
      title: `${category.title} проекти`,
      description: `Реализирани ${category.title} проекти от архитектурно студио ABC Дизайн.`,
    },
  };
}

export default async function CategoryPage({ params }) {
  const resolvedParams = await params;
  const category = getCategory(resolvedParams.category);
  if (!category) {
    notFound();
  }

  const getMaxYear = (y) => {
    const matches = (y || "").match(/\d{4}/g);
    return matches ? Math.max(...matches.map(Number)) : 0;
  };
  const sortedProjects = [...category.allProjects].sort(
    (a, b) => getMaxYear(b.year) - getMaxYear(a.year),
  );

  const categorySchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${category.title} проекти`,
    description: `Реализирани проекти в категория ${category.title}`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: sortedProjects.length,
      itemListElement: sortedProjects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `https://www.abcdesign.bg/projects/${category.slug}/${project.slug}`,
        item: {
          "@type": "CreativeWork",
          name: project.title,
          image: `https://www.abcdesign.bg/images/projects/${project.main}`,
          dateCreated: project.year?.split(" - ")[0],
          headline: project.title,
          creator: {
            "@id": "https://www.abcdesign.bg/#official",
          },
          locationCreated: {
            "@type": "Place",
            name: project.location || "България",
          },
          genre: category.title,
          mainEntityOfPage: `https://www.abcdesign.bg/projects/${category.slug}/${project.slug}`,
        },
      })),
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
    ],
  };

  return (
    <section className={styles.wrapper}>
      <JsonLd data={categorySchema} />
      <JsonLd data={breadcrumbsSchema} id="breadcrumbs-schema" />
      <div className={styles.header}>
        <h1 className={styles.heading}>{category.title}</h1>
        <MainButton
          href="/projects"
          text="Проекти"
          asLink={true}
          showArrow={true}
        />
      </div>
      <ul role="list" className={styles.list}>
        {sortedProjects.map((data) => (
          <li key={data.id} className={styles.li}>
            <Link
              href={`/projects/${resolvedParams.category}/${data.slug}`}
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
                  <p className={styles.attrtext}>{data.address}</p>
                </div>
                <div className={styles.attr}>
                  <FontAwesomeIcon icon={faCalendarDays} />
                  <p className={styles.attrtext}>{data.year}</p>
                </div>
                <div className={styles.attr}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="16"
                    viewBox="15 -25 480 350"
                  >
                    <g fill="#d1d5db">
                      <path d="M65.11 107.53 253.54 1.15a8.968 8.968 0 0 1 8.82.02l188.27 107.31c4.31 2.45 5.83 7.94 3.38 12.25a8.987 8.987 0 0 1-3.13 3.23L264.6 237.36c-2.99 1.83-6.64 1.69-9.44-.05L64.4 123.34c-4.25-2.55-5.64-8.07-3.09-12.32a8.912 8.912 0 0 1 3.8-3.49zm253.74 176.35c4.79 1.26 7.66 6.19 6.4 10.99-1.26 4.79-6.19 7.66-10.98 6.4l-30.27-8c-4.8-1.26-7.67-6.19-6.4-10.99l8.15-30.84c1.26-4.8 6.18-7.66 10.98-6.4 4.8 1.26 7.67 6.18 6.41 10.98l-2.81 10.61 179.38-103.48-9.85-2.64c-4.8-1.28-7.65-6.22-6.37-11.01 1.28-4.8 6.22-7.66 11.02-6.38l30.81 8.26c4.8 1.28 7.65 6.22 6.37 11.02l-8.1 30.24c-1.28 4.8-6.22 7.65-11.02 6.37-4.8-1.28-7.65-6.22-6.37-11.02l2.49-9.3-178.42 102.92 8.58 2.27zm-115.09 17.38c-4.96.41-9.32-3.28-9.72-8.23-.4-4.96 3.28-9.32 8.24-9.72l9.07-.77-187.91-112.3 2.36 8.82c1.28 4.79-1.57 9.73-6.37 11.01-4.8 1.29-9.74-1.57-11.02-6.37l-8.1-30.23c-1.28-4.8 1.57-9.74 6.37-11.02l30.81-8.26c4.8-1.28 9.74 1.57 11.02 6.37 1.28 4.8-1.57 9.73-6.37 11.02l-10.28 2.75 191.55 114.49-.87-10.23c-.4-4.95 3.28-9.31 8.24-9.71 4.95-.41 9.31 3.28 9.71 8.23l2.7 31.79c.41 4.95-3.28 9.31-8.23 9.72l-31.2 2.64z" />
                      <path d="M257.9 19.29 86.88 115.84l173 103.36L428.5 116.54 257.9 19.29z" />
                    </g>
                  </svg>
                  <p className={styles.attrtext}>{data.area}</p>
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
