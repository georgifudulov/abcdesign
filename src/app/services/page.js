import styles from "./page.module.css";
import Contact from "@/components/Contact/Contact";
import allServices from "@/data/allServices";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircle } from "@fortawesome/free-solid-svg-icons";
import WhyUs from "@/components/WhyUs/WhyUs";
import JsonLd from "@/components/JsonLd/JsonLd";
import MainButton from "@/components/MainButton/MainButton";
import Faq from "@/components/Faq/Faq";
import { servicesFaq } from "@/data/faq";
import BimShowcase from "@/components/BimShowcase/BimShowcase";

export const metadata = {
  title: "Услуги – Архитектурно и BIM/Revit проектиране и BIM Услуги",
  description:
    "Проектиране, проучване, BIM Услуги (БИМ моделиране, координация, Clash Detection) и Revit (Ревит) консултации от ABC Дизайн и арх. Веселин Василев за България и международни проекти.",
};

export default function Services() {
  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Архитектурно проектиране, BIM Услуги, BIM координация и Revit консултации / Architectural Design & BIM Services",
    provider: {
      "@type": "ProfessionalService",
      "@id": "https://www.abcdesign.bg/#official",
      name: "ABC Дизайн",
      knowsAbout: [
        "Архитектурно проектиране",
        "Architectural Design",
        "BIM Услуги",
        "BIM Services",
        "BIM Modeling",
        "BIM Coordination & Clash Detection",
        "Autodesk Revit",
        "Ревит",
        "BIM",
        "БИМ",
        "Dynamo",
        "Building Energy Modeling (BEM)",
        "AutoCAD",
        "Navisworks",
        "Bexel Manager",
        "Autodesk Construction Cloud",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Варна",
        addressCountry: "BG",
      },
    },
    areaServed: [
      { "@type": "Country", name: "България" },
      { "@type": "City", name: "Варна" },
      { "@type": "Place", name: "Европа / Международно" },
    ],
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
        <div style={{ marginTop: "1.25rem" }}>
          <MainButton
            href="#contact"
            text="Заявете консултация"
            showArrow={true}
            asLink={true}
          />
        </div>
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
      <BimShowcase lang="bg" />
      <WhyUs />
      <Faq items={servicesFaq} heading="Често задавани въпроси за услугите" />
      <Contact />
    </div>
  );
}
