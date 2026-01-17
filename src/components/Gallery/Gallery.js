"use client";

import styles from "./Gallery.module.css";
import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";

export default function Gallery({ photos }) {
  return (
    <section className={styles.section}>
      <h4 className={styles.title}>Галерия</h4>
      <PhotoProvider>
        <div className={styles.gallery}>
          {photos.map((image, i) => (
            <div className={styles.container} key={i}>
              <PhotoView src={`/images/projects/${image}`}>
                <img
                  src={`/images/projects/${image}`}
                  alt=""
                  className={styles.image}
                />
              </PhotoView>
            </div>
          ))}
        </div>
      </PhotoProvider>
    </section>
  );
}
