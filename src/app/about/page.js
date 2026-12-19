import styles from "./page.module.css";
import Stats from "@/components/Stats/Stats";
import Contact from "@/components/Contact/Contact";
import MainButton from "@/components/MainButton/MainButton";
import WhyUs from "@/components/WhyUs/WhyUs";
import JsonLd from "@/components/JsonLd/JsonLd";

export const metadata = {
  title: "За нас – арх. Веселин Василев (BIM и Revit специалист, Варна)",
  description:
    "Научете повече за ABC Дизайн и арх. Веселин Василев – BIM (БИМ) специалист и Revit (Ревит) експерт във Варна с над 20 години опит в архитектурното проектиране.",
};

export default function About() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": "https://www.abcdesign.bg/about/#webpage",
        url: "https://www.abcdesign.bg/about",
        name: "За нас | ABC Дизайн",
        description:
          "Научете повече за ABC Дизайн и арх. Веселин Василев – BIM (БИМ) специалист и Revit (Ревит) експерт във Варна.",
      },
      {
        "@type": "Person",
        "@id": "https://www.abcdesign.bg/about/#veselin-vasilev",
        name: "арх. Веселин Василев",
        jobTitle: "Основател, Главен архитект, Revit и BIM специалист",
        worksFor: {
          "@id": "https://www.abcdesign.bg/#official",
        },
        description:
          "Архитект и BIM (БИМ) / Revit (Ревит) специалист във Варна с над 20 години опит в архитектурното проектиране, BIM координацията и професионалните обучения.",
        knowsAbout: [
          "Autodesk Revit",
          "Ревит",
          "BIM",
          "БИМ",
          "БИМ проектиране",
          "BIM координация",
          "Обучения по Revit Варна",
          "AutoCAD",
          "Autodesk Construction Cloud",
          "Bexel Manager",
          "Navisworks",
          "Архитектурно проектиране",
        ],
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "УАСГ – София (Университет по архитектура, строителство и геодезия)",
        },
        affiliation: [
          {
            "@type": "CollegeOrUniversity",
            name: "ВСУ „Черноризец Храбър“ (VFU)",
            url: "https://www.vfu.bg",
          },
          {
            "@type": "Organization",
            name: "Европейски цифров иновационен хъб (ЕЦИХ / EDIH)",
          },
        ],
        image: "https://www.abcdesign.bg/images/manager.png",
        sameAs: ["https://www.linkedin.com/in/veselin-vasilev-a2530638/"],
      },
    ],
  };
  
  return (
    <div className={styles.wrapper}>
      <JsonLd data={aboutSchema} />
      <section className={styles.history}>
        <div className={styles.image}>
          <div className={styles.photocontainer}>
            <img
              src="/images/manager.png"
              alt="арх. Веселин Василев – основател и BIM/Revit специалист, ABC Дизайн Варна"
            />
          </div>
          <h2 className={styles.name}>Веселин Василев</h2>
          <p className={styles.rank}>Архитект и Главен изпълнителен директор</p>
        </div>
        <div className={styles.text}>
          <h1 className={styles.heading}>Нашата История</h1>
          <p className={styles.desc}>
            АВС - Дизайн ЕООД е проектантско бюро, основано в гр. Варна през 2004
            г. от архитект Веселин Василев. Фирмата работи основно в областта на
            индивидуалните и многофамилни жилищни сгради. Наред с това, сред
            реализациите са и редица семейни хотели, търговски сгради,
            медицински центрове и др. Към настоящия момент АВС Дизайн е въвела в
            експлоатация над 110 обекта от всякакъв тип. Проектантското бюро
            работи основно във Варна и областта.
          </p>
          <h3 className={styles.point}>Нашата Мисия</h3>
          <p className={styles.desc}>
            Нашата мисия е да създаваме устойчива, функционална и естетически
            издържана архитектура, която отговаря на реалните нужди на хората и
            средата, в която живеят. В АВС – Дизайн вярваме в отговорното
            проектиране, вниманието към детайла и дългосрочната стойност на
            всяка сграда – от индивидуалния дом до обществените и търговски
            обекти. Стремим се към коректно партньорство с инвеститори и
            институции, високо професионално качество и решения, съобразени с
            контекста на Варна и региона, като съчетаваме натрупания опит с
            модерни технологии и съвременни проектантски практики.
          </p>
          <h3 className={styles.point}>За Основателя</h3>
          <p className={styles.desc}>
            Арх. Веселин Василев е роден във Варна през 1969 г. и завършва
            Архитектура в УАСГ – София през 1996 г. След дипломирането си работи
            като проектант във Варна. След 2001 г. е асистент и хоноруван
            преподавател във ВСУ „Черноризец Храбър“, където води дисциплини,
            свързани с архитектурно проектиране, AutoCAD, Revit и BIM. През 2006
            г. основава проектантско бюро АВС Дизайн ЕООД във Варна, в което е
            водещ проектант и управител, реализирало множество жилищни и
            ваканционни сгради. Между 2015 и 2016 г. работи като Revit архитект
            в Лондон, а след 2017 г. е архитект и BIM специалист в различни
            проектантски студиа, паралелно с водене на квалификационни курсове
            по Revit и BIM (Ревит и БИМ).
          </p>
          <MainButton
            href="/services"
            text="Услуги"
            showArrow={true}
            asLink={true}
          />
        </div>
      </section>
      <Stats />
      <WhyUs />
      <Contact />
    </div>
  );
}
