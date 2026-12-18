import styles from "./page.module.css";
import Contact from "@/components/Contact/Contact";
import allServices from "@/data/allServices";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircle } from "@fortawesome/free-solid-svg-icons";
import WhyUs from "@/components/WhyUs/WhyUs";
import JsonLd from "@/components/JsonLd/JsonLd";

export const metadata = {
  title: "Услуги – Архитектурно и BIM/Revit проектиране във Варна",
  description:
    "Проектиране, проучване, BIM (БИМ) внедряване и Revit (Ревит) консултации от ABC Дизайн и арх. Веселин Василев, Варна.",
};

export default function Services() {
  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Архитектурно проектиране, BIM (БИМ) координация и Revit (Ревит) консултации",
    provider: {
      "@type": "ProfessionalService",
      "@id": "https://www.abcdesign.bg/#official",
      name: "ABC Дизайн",
      knowsAbout: [
        "Архитектурно проектиране",
        "Autodesk Revit",
        "Ревит",
        "BIM",
        "БИМ",
        "BIM координация",
        "AutoCAD",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Варна",
        addressCountry: "BG",
      },
    },
    areaServed: {
      "@type": "City",
      name: "Варна",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Архитектурни и консултантски услуги",
      itemListElement: allServices.map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Service",
          name: service.heading,
          description: `${service.description} Включва: ${service.items.join(", ")}`,
        },
      })),
    },
  };
  return (
    <div className={styles.wrapper}>
      <JsonLd data={servicesSchema} />
      <section className={styles.headsection}>
        <h1 className={styles.h1}>Услуги</h1>
        <p className={styles.maindesc}>
          Предлагаме цялостни архитектурни услуги – от първоначални проучвания и
          концептуално проектиране до консултации и внедряване на съвременни BIM
          процеси (БИМ и Ревит / Revit). Работим с фокус върху функционалността, нормативната
          съобразност и качествената реализация на всеки проект, съобразен с
          конкретните цели на инвеститора и спецификата на обекта.
        </p>
      </section>
      {allServices.map((element) => (
        <section className={styles.mainsection} key={element.id}>
          <div className={styles.photocontainer}>
            <img
              src={element.image}
              alt={element.heading}
              className={styles.image}
            />
          </div>
          <div className={styles.textcontainer}>
            <h2 className={styles.servicetitle}>{element.heading}</h2>
            <p className={styles.servicedesc}>{element.description}</p>
            <p className={styles.include}>Нашите услуги включват:</p>
            <ul role="list" className={styles.list}>
              {element.items.map((item, id) => (
                <li className={styles.item} key={id}>
                  <div className={styles.icon}>
                    <FontAwesomeIcon icon={faCircle} />
                  </div>
                  <p className={styles.name}>{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
      <WhyUs />
      <Contact />
    </div>
  );
}
