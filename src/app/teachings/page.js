import TeachingHero from "@/components/TeachingHero/TeachingHero";
import LearnHow from "@/components/LearnHow/LearnHow";
import LearnWhat from "@/components/LearnWhat/LearnWhat";
import Contact from "@/components/Contact/Contact";
import JsonLd from "@/components/JsonLd/JsonLd";

export const metadata = {
  title: "Обучения по Revit и BIM (Ревит / БИМ) във Варна",
  description:
    "Цялостна индивидуална програма за обучения във Варна по Autodesk Revit (Ревит), BIM (БИМ), AutoCAD, BIM 360 и Autodesk Construction Cloud с арх. Веселин Василев. Фокус върху практически умения в реална проектантска среда.",
};

export default function Teachings() {
  const teachingsSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Индивидуална програма за обучения по BIM, CAD и Revit във Варна",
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
      description: "Практически насочено обучение по Revit (Ревит) и BIM (БИМ) в реална работна среда.",
      location: {
        "@type": "Place",
        name: "Присъствено във Варна / Онлайн",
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
      "BIM",
      "БИМ",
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
      "Архитектурно проектиране",
    ],
  };

  return (
    <>
      <JsonLd data={teachingsSchema} />
      <TeachingHero />
      <LearnWhat />
      <LearnHow />
      <Contact />
    </>
  );
}
