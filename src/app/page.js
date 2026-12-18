import Featured from "@/components/Featured/Featured";
// import styles from "./page.module.css";
import Hero from "@/components/Hero/Hero";
import Stats from "@/components/Stats/Stats";
import Info from "@/components/Info/Info";
import Contact from "@/components/Contact/Contact";
import ProjectsMap from "@/components/ProjectsMap/ProjectsMap";
import SocialMedia from "@/components/SocialMedia/SocialMedia";
import JsonLd from "@/components/JsonLd/JsonLd";

export default function Home() {
  const homeSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    additionalType: "http://www.wikidata.org/entity/Q170658",
    "@id": "https://www.abcdesign.bg/#official",
    name: "ABC Дизайн",
    description:
      "Архитектурно и проектантско бюро във Варна, специализирано в жилищни и обществени сгради, BIM (БИМ) проектиране, Revit (Ревит) координация, консултации и обучения.",
    image: "https://www.abcdesign.bg/images/og-image.png",
    url: "https://www.abcdesign.bg",
    telephone: "+359888490761",
    founder: {
      "@type": "Person",
      "@id": "https://www.abcdesign.bg/about/#veselin-vasilev",
      name: "арх. Веселин Василев",
    },
    areaServed: [
      { "@type": "City", name: "Варна" },
      { "@type": "Country", name: "България" },
    ],
    knowsAbout: [
      "Архитектурно проектиране",
      "Autodesk Revit",
      "Ревит",
      "BIM",
      "БИМ",
      "БИМ проектиране",
      "BIM координация",
      "Обучения по Revit Варна",
      "AutoCAD",
      "Autodesk Construction Cloud",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "16 ул. Славянска",
      addressLocality: "Варна",
      postalCode: "9000",
      addressCountry: "BG",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 43.2056,
      longitude: 27.9234,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    sameAs: ["https://www.facebook.com/profile.php?id=100036755185842"],
  };

  return (
    <>
      <JsonLd data={homeSchema} />
      <Hero />
      <SocialMedia />
      <Featured />
      <Info />
      <Stats />
      <ProjectsMap />
      <Contact />
    </>
  );
}
