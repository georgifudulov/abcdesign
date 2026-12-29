import styles from "./page.module.css";
import Image from "next/image";
import Stats from "@/components/Stats/Stats";
import Contact from "@/components/Contact/Contact";
import MainButton from "@/components/MainButton/MainButton";
import WhyUs from "@/components/WhyUs/WhyUs";
import JsonLd from "@/components/JsonLd/JsonLd";
import CredentialsBar from "@/components/CredentialsBar/CredentialsBar";

export const metadata = {
  title: "За нас – арх. Веселин Василев (BIM и Revit специалист)",
  description:
    "Научете повече за ABC Дизайн и арх. Веселин Василев – архитект, BIM (БИМ) специалист и Revit (Ревит) експерт с над 20 години опит в архитектурното и BIM проектиране, консултации и обучения в България и чужбина (базирани във Варна).",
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
          "Научете повече за ABC Дизайн и арх. Веселин Василев – BIM (БИМ) специалист и Revit (Ревит) експерт за България и международни проекти.",
      },
      {
        "@type": "Person",
        "@id": "https://www.abcdesign.bg/about/#veselin-vasilev",
        name: "арх. Веселин Василев",
        jobTitle: "Основател, Главен архитект, Revit и BIM специалист / Founder & Lead BIM Architect",
        worksFor: {
          "@id": "https://www.abcdesign.bg/#official",
        },
        description:
          "Архитект и BIM (БИМ) / Revit (Ревит) специалист с над 20 години опит в архитектурното проектиране, BIM координацията, внедряването и професионалните обучения в България и международно.",
        knowsAbout: [
          "Архитектурно проектиране",
          "Architectural Design",
          "Autodesk Revit",
          "Ревит",
          "BIM",
          "БИМ",
          "BIM проектиране и моделиране",
          "BIM Modeling",
          "BIM координация",
          "BIM Coordination & Clash Detection",
          "BIM консултации и внедряване",
          "BIM Consulting & Implementation",
          "Revit Families & Templates",
          "Dynamo",
          "Building Energy Modeling (BEM)",
          "Обучения по Revit и BIM",
          "Revit Training",
          "AutoCAD",
          "Autodesk Construction Cloud",
          "Bexel Manager",
          "Navisworks",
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
            name: "Европейски цифров иновационен хъб в сектор строителство (ЕЦИХ / EDIH)",
            url: "https://www.edih-construction.bg",
          },
        ],
        image: "https://www.abcdesign.bg/images/manager.png",
        sameAs: [
          "https://www.linkedin.com/in/veselin-vasilev-a2530638/",
          "https://architecturalspies.com/staff.php",
          "https://www.researchgate.net/publication/358487977_Building_energy_modeling_BEM_of_cultural_heritage_Case_study_28_Dragoman_St_Varna_Bulgaria",
        ],
        subjectOf: [
          {
            "@type": "CreativeWork",
            name: "Научни конференции ArCivE – ВСУ „Черноризец Храбър“",
            url: "https://events.vfu.bg/arcive/",
          },
          {
            "@type": "ScholarlyArticle",
            name: "Proceedings ArCivE 2025 – ВСУ „Черноризец Храбър“",
            url: "https://events.vfu.bg/arcive/files/2025/Proceedings%20ArCivE%202025.pdf",
          },
          {
            "@type": "ScholarlyArticle",
            name: "Revit and Dynamo – КАБ (Камара на архитектите в България)",
            url: "https://kab.bg/core/wp-content/uploads/2024/04/Revit-And-Dynamo-PPP.pdf",
          },
          {
            "@type": "ScholarlyArticle",
            name: "Публикация в Известия на СУБ – Варна (7382)",
            url: "https://journals.mu-varna.bg/index.php/isuvknv/article/view/7382",
          },
          {
            "@type": "ScholarlyArticle",
            name: "Публикация в Известия на СУБ – Варна (7383)",
            url: "https://journals.mu-varna.bg/index.php/isuvknv/article/view/7383",
          },
          {
            "@type": "ScholarlyArticle",
            name: "Сборник КНВ 2020 – Съюз на учените – Варна",
            url: "https://su-varna.org/izdanij/2020/KNV_2020.pdf",
          },
          {
            "@type": "Course",
            name: "BIM с Autodesk Revit – Ниво 1 (ЕЦИХ в сектор строителство)",
            url: "https://www.edih-construction.bg/etn/bim-c-autodesk-revit-nivo-1",
          },
          {
            "@type": "Course",
            name: "BIM с Autodesk Revit – Ниво 2: Курс за архитекти проектанти (ЕЦИХ)",
            url: "https://www.edih-construction.bg/etn/bim-c-autodesk-revit-nivo-2-kurs-za-arhitekti-proektanti",
          },
        ],
      },
      {
        "@type": "Person",
        "@id": "https://www.abcdesign.bg/about/#dimitar-dimitrov",
        name: "арх. Димитър Димитров",
        jobTitle: "Архитект, технически ръководител и BIM / ценообразуване специалист",
        image: "https://www.abcdesign.bg/images/dimitar-dimitrov.jpg",
        worksFor: {
          "@id": "https://www.abcdesign.bg/#official",
        },
        alumniOf: [
          {
            "@type": "CollegeOrUniversity",
            name: "ВСУ „Черноризец Храбър“ – Архитектура",
          },
          {
            "@type": "CollegeOrUniversity",
            name: "ИУ – Варна (Икономика на строителството)",
          },
          {
            "@type": "EducationalOrganization",
            name: "ТС „Васил Левски“ – Варна (Строителство и архитектура)",
          },
        ],
        knowsAbout: [
          "Autodesk Revit",
          "AutoCAD",
          "BIM",
          "БИМ",
          "Количествени сметки от 3D BIM модел",
          "Ценообразуване в строителството",
          "Building Manager",
          "Техническо ръководство на строителни обекти",
          "Строителство с естествени материали (конопобетон)",
        ],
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
            АВС - Дизайн ЕООД е проектантско бюро, основано в гр. Варна през 2006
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
      <section className={styles.teamSection} aria-label="Нашият екип">
        <h2 className={styles.teamHeading}>Нашият екип</h2>
        <div className={styles.teamCard}>
          <div className={styles.teamPhotoWrap}>
            <Image
              src="/images/dimitar-dimitrov.jpg"
              alt="арх. Димитър Димитров – архитект, технически ръководител и BIM специалист, ABC Дизайн"
              width={220}
              height={260}
              sizes="(max-width: 800px) 220px, 220px"
              className={styles.teamPhoto}
            />
          </div>
          <div className={styles.teamBody}>
            <h3 className={styles.teamName}>арх. Димитър Димитров</h3>
            <p className={styles.teamRole}>
              Архитект, технически ръководител и BIM специалист
            </p>
            <p className={styles.teamBio}>
              Над 22 години практически опит като технически ръководител на
              строителни обекти в „МиГ-Маркет“ ЕООД, „Сити Билдинг“ ООД, ВСК,
              „Трансстрой Инженеринг“ ЕООД, „Хоум Про“ и „Тодем“ ООД, както и
              като чертожник (технически изпълнител) в „Агрополихим“ АД – гр.
              Девня. Завършил „Строителство и архитектура“ (ТС „Васил Левски“ –
              Варна), „Икономика на строителството“ (ИУ – Варна) и „Архитектура“
              във ВСУ „Черноризец Храбър“ (2024 г., архитект с ограничена
              проектантска правоспособност). Специализиран в практическото
              приложение на BIM (Autodesk Revit) на строителния обект —
              генериране на количествени сметки от 3D модел, ценообразуване с
              Building Manager и работа с AutoCAD. Преподавател в курсове за
              технически ръководители към ЦПО „Богоя“ и автор на проекти с
              естествени материали (конопобетон).
            </p>
            <div className={styles.teamTags}>
              <span className={styles.teamTag}>22+ г. опит на обект</span>
              <span className={styles.teamTag}>Autodesk Revit &amp; BIM</span>
              <span className={styles.teamTag}>Количествени сметки (3D)</span>
              <span className={styles.teamTag}>Building Manager</span>
              <span className={styles.teamTag}>AutoCAD</span>
              <span className={styles.teamTag}>Преподавател (ЦПО „Богоя“)</span>
              <span className={styles.teamTag}>Естествени материали (конопобетон)</span>
            </div>
          </div>
        </div>
      </section>
      <Stats />
      <CredentialsBar />
      <WhyUs />
      <Contact />
    </div>
  );
}
