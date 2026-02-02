import TeachingHero from "@/components/TeachingHero/TeachingHero";
import LearnHow from "@/components/LearnHow/LearnHow";
import LearnWhat from "@/components/LearnWhat/LearnWhat";
import Contact from "@/components/Contact/Contact";
import JsonLd from "@/components/JsonLd/JsonLd";

export const metadata = {
  title: "Обуения",
  description:
    "Цялостна индивидуална програма за обуения по Revit, AutoCAD, BIM 360, Autodesk Construction Cloud и много други. Фокус върху практически умения в реална проектантска среда.",
};

export default function Teachings() {
  const teachingsSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Индивидуална програма за обучения по BIM, CAD и Revit",
    description: metadata.description,
    provider: {
      "@type": "ArchitecturalService",
      name: "ABC Дизайн",
      "@id": "https://www.abcdesign.bg/#official",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Individual",
      instructionalProgramMethod: "Practical focus in real environment",
      location: {
        "@type": "Place",
        name: "Присъствено / Онлайн",
        address: "гр. Варна, България",
      },
    },
    coursePrerequisites: "Revit, AutoCAD, BIM 360, Autodesk Construction Cloud",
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
