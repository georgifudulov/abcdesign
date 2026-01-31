"use client";

import { APIProvider, Map, Marker } from "@vis.gl/react-google-maps";
import styles from "./ProjectMap.module.css";
import waypoints from "@/data/waypoints";

export default function ProjectsMap() {
  return (
    <section className={styles.section}>
      <h3 className={styles.title}>Всички Въведени Обекти</h3>
      <section className={styles.map}>
        <APIProvider apiKey={process.env.NEXT_PUBLIC_MAPS_KEY}>
          <Map defaultCenter={{ lat: 43.219, lng: 27.925 }} defaultZoom={11}>
            {waypoints.map((p) => (
              <Marker
                key={p.id}
                position={{ lat: p.lat, lng: p.lng }}
                title={p.name}
              />
            ))}
          </Map>
        </APIProvider>
      </section>
    </section>
  );
}
