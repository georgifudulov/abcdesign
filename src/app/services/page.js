import styles from "./page.module.css";
import Contact from "@/components/Contact/Contact";
import allServices from "@/data/allServices";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircle } from "@fortawesome/free-solid-svg-icons";
import WhyUs from "@/components/WhyUs/WhyUs";
import JsonLd from "@/components/JsonLd/JsonLd";

export const metadata = {
  title: "Услуги",
  description: "Проектиране, Проучване и Консултации от ABC Дизайн, Варна.",
};

export default function Services() {
  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Architectural Services",
    provider: {
      "@type": "ArchitecturalService",
      "@id": "https://www.abcdesign.bg/#official",
      name: "ABC Дизайн",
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
      itemListElement: allServices.map((service) => ({
        "@type": "ListItem",
        position: service.id + 1,
        item: {
          "@type": "Service",
          name: service.heading,
          description: service.description,
          offers: {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.items.join(", "),
            },
          },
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
          процеси. Работим с фокус върху функционалността, нормативната
          съобразност и качествената реализация на всеки проект, съобразен с
          конкретните цели на инвеститора и спецификата на обекта.
        </p>
      </section>
      {allServices.map((element) => (
        <section className={styles.mainsection} key={element.id}>
          <div className={styles.photocontainer}>
            <img
              src={element.image}
              alt="service image"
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
