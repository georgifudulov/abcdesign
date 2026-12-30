import Image from "next/image";
import styles from "./BimShowcase.module.css";

const ITEMS = [
  {
    src: "/images/bim/avenue-road-point-cloud.jpg",
    width: 1190,
    height: 1400,
    titleBg: "Scan-to-BIM (Point Cloud към Revit) – Avenue Road, Лондон",
    descBg: "Интегриране на лазерно сканиране (Autodesk ReCap) и 3D BIM моделиране в Revit.",
    titleEn: "Scan-to-BIM (Point Cloud to Revit) – Avenue Road, London",
    descEn: "Laser scan point cloud integration (Autodesk ReCap) and as-built 3D Revit modeling.",
  },
  {
    src: "/images/bim/avenue-road-3d-revit.jpg",
    width: 1329,
    height: 860,
    titleBg: "3D архитектурен BIM модел – Avenue Road, Лондон",
    descBg: "Пълен 3D Revit модел за архитектурна документация и визуализация.",
    titleEn: "3D Architectural Revit BIM Model – Avenue Road, London",
    descEn: "Detailed 3D Autodesk Revit model for architectural documentation and visualization.",
  },
  {
    src: "/images/bim/chelsea-manor-wireframe.jpg",
    width: 1400,
    height: 1081,
    titleBg: "Revit Wireframe координация – Chelsea Manor St, Лондон",
    descBg: "Структурна и архитектурна проверка на геометрията в 3D Revit среда.",
    titleEn: "Revit Wireframe Coordination – Chelsea Manor St, London",
    descEn: "3D structural and architectural geometry coordination inside Autodesk Revit.",
  },
  {
    src: "/images/bim/chelsea-manor-section.jpg",
    width: 1400,
    height: 719,
    titleBg: "Архитектурен BIM разрез – Chelsea Manor St, Лондон",
    descBg: "Работен разрез с нива, оси, помещения и спецификации директно от Revit модела.",
    titleEn: "Architectural BIM Section – Chelsea Manor St, London",
    descEn: "Technical Revit section generated directly from the coordinated BIM model.",
  },
];

export default function BimShowcase({ lang = "bg" }) {
  const isEn = lang === "en";
  return (
    <section
      className={styles.section}
      aria-label={isEn ? "Real Revit & BIM Work" : "Реални BIM и Revit проекти"}
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.heading}>
            {isEn
              ? "Real Revit & Scan-to-BIM Deliverables"
              : "Примери от реални BIM и Revit проекти"}
          </h2>
          <p className={styles.subheading}>
            {isEn
              ? "Selected point-cloud-to-BIM, 3D modeling, and technical section outputs from UK & international projects"
              : "Извадки от реални модели в Autodesk Revit — Scan-to-BIM (Point Cloud), 3D моделиране и работни разрези"}
          </p>
        </div>

        <div className={styles.grid}>
          {ITEMS.map((item) => {
            const title = isEn ? item.titleEn : item.titleBg;
            const desc = isEn ? item.descEn : item.descBg;
            return (
              <figure key={item.src} className={styles.card}>
                <div className={styles.imgWrap}>
                  <Image
                    src={item.src}
                    alt={title}
                    width={item.width}
                    height={item.height}
                    sizes="(max-width: 768px) 100vw, 540px"
                    className={styles.img}
                  />
                </div>
                <figcaption className={styles.caption}>
                  <h3 className={styles.cardTitle}>{title}</h3>
                  <p className={styles.cardDesc}>{desc}</p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
