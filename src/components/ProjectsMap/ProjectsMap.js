"use client";

import { APIProvider, Map, Marker } from "@vis.gl/react-google-maps";
import projects from "@/data/projects";
import styles from "./ProjectMap.module.css";

export default function ProjectsMap() {
  const allProjects = projects
    .flatMap((set) => set.allProjects)
    .filter(
      (p) =>
        typeof p.lat === "number" &&
        typeof p.lng === "number" &&
        !Number.isNaN(p.lat) &&
        !Number.isNaN(p.lng),
    );

  return (
    <section className={styles.section}>
      <h3 className={styles.title}>Всички Въведени Обекти</h3>
      <section className={styles.map}>
        <APIProvider apiKey={process.env.NEXT_PUBLIC_MAPS_KEY}>
          <Map
            defaultCenter={{ lat: 42.7339, lng: 25.4858 }} // Bulgaria center
            defaultZoom={7}
          >
            {allProjects.map((p) => (
              <Marker
                key={p.id}
                position={{ lat: p.lat, lng: p.lng }}
                title={p.title}
              />
            ))}
          </Map>
        </APIProvider>
      </section>
    </section>
  );
}
