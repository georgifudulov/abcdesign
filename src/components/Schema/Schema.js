"use client"

import styles from "./Schema.module.css";
import Image from "next/image";
import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";

export default function Schema({ schemas }) {
  return (
    <section className={styles.section}>
      <h4 className={styles.title}>Схема</h4>
      <PhotoProvider>
        <div className={styles.schemas}>
          {schemas.map((image, i) => (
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
