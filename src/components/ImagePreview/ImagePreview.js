"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import styles from "./ImagePreview.module.css";

export default function ImagePreview({ images }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const touchStartX = useRef(null);

  const prev = () =>
    setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () =>
    setIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  // swipe
  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;

    if (diff > 50) next();
    if (diff < -50) prev();

    touchStartX.current = null;
  };

  // ESC close
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* PREVIEW */}
      <div
        className={styles.preview}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onClick={() => setOpen(true)}
      >
        <Image
          src={images[index]}
          alt=""
          fill
          priority
          sizes="100vw"
        />

        <button className={styles.prev} onClick={(e) => { e.stopPropagation(); prev(); }}>
          ‹
        </button>
        <button className={styles.next} onClick={(e) => { e.stopPropagation(); next(); }}>
          ›
        </button>
      </div>

      {/* FULLSCREEN */}
      {open && (
        <div className={styles.overlay} onClick={() => setOpen(false)}>
          <div
            className={styles.modal}
            onClick={(e) => e.stopPropagation()}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <Image
              src={images[index]}
              alt="gallery photo"
              fill
              sizes="100vw"
              priority
            />

            <button className={styles.prev} onClick={prev}>‹</button>
            <button className={styles.next} onClick={next}>›</button>
            <button className={styles.close} onClick={() => setOpen(false)}>
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
}
