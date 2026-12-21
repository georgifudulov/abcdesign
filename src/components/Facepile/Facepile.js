import styles from "./Facepile.module.css";
import faces from "@/data/faces";
import Image from "next/image";

export default function Facepile() {
  return (
    <div className={styles.container}>
      {faces.map((face) => (
        <div className={styles.imagecont} key={face.id}>
          <Image
            src={face.image}
            alt="Доволен клиент на ABC Дизайн"
            fill
            sizes="48px"
            className={styles.image}
            draggable={false}
          />
        </div>
      ))}
    </div>
  );
}
