import TeachingHero from "@/components/TeachingHero/TeachingHero";
import LearnHow from "@/components/LearnHow/LearnHow";
import LearnWhat from "@/components/LearnWhat/LearnWhat";
import Contact from "@/components/Contact/Contact";
import JsonLd from "@/components/JsonLd/JsonLd";
import CourseDetails from "@/components/CourseDetails/CourseDetails";
import Faq from "@/components/Faq/Faq";
import { teachingsFaq } from "@/data/faq";

export const metadata = {
  title: "Обучения по Revit и BIM (Ревит / БИМ) – присъствено и онлайн",
  description:
    "Цялостна индивидуална и корпоративна програма за обучения (присъствено във Варна и онлайн за цяла България и чужбина) по Autodesk Revit (Ревит), BIM (БИМ), Dynamo, AutoCAD, BIM 360, Autodesk Construction Cloud, Navisworks и Bexel Manager с арх. Веселин Василев.",
};

export default function Teachings() {
  const teachingsSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Индивидуална и корпоративна програма за обучения по BIM, CAD и Revit (присъствено и онлайн)",
    description: metadata.description,
    instructor: {
      "@type": "Person",
      "@id": "https://www.abcdesign.bg/about/#veselin-vasilev",
      name: "арх. Веселин Василев",
    },
    provider: {
      "@type": "LocalBusiness",
      name: "ABC Дизайн",
      "@id": "https://www.abcdesign.bg/#official",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: ["Individual", "Onsite", "Online"],
      description: "Практически насочено обучение по Revit (Ревит) и BIM (БИМ) в реална работна среда – присъствено и онлайн.",
      location: {
        "@type": "Place",
        name: "Онлайн (България и международно) / Присъствено във Варна",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Варна",
          addressCountry: "BG",
        },
      },
    },
    teaches: [
      "Autodesk Revit",
      "Ревит",
      "Revit Training",
      "BIM",
      "БИМ",
      "BIM Modeling",
      "BIM Coordination",
      "Dynamo",
      "Building Energy Modeling (BEM)",
      "AutoCAD",
      "BIM 360",
      "Autodesk Construction Cloud",
      "Bexel Manager",
      "Navisworks",
    ],
    about: [
      "Revit",
      "Ревит",
      "BIM",
      "БИМ",
      "BIM Consulting",
      "Архитектурно проектиране",
      "Architectural Design",
    ],
  };

  return (
    <>
      <JsonLd data={teachingsSchema} />
      <TeachingHero />
      <LearnWhat />
      <LearnHow />
      <CourseDetails />
      <Faq items={teachingsFaq} heading="Често задавани въпроси за обученията" />
      <Contact />
    </>
  );
}
