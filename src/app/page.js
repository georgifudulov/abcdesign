import Featured from "@/components/Featured/Featured";
// import styles from "./page.module.css";
import Hero from "@/components/Hero/Hero";
import Stats from "@/components/Stats/Stats";
import Info from "@/components/Info/Info";
import Contact from "@/components/Contact/Contact";
import ProjectsMap from "@/components/ProjectsMap/ProjectsMap";
import SocialMedia from "@/components/SocialMedia/SocialMedia";
import JsonLd from "@/components/JsonLd/JsonLd";
import CredentialsBar from "@/components/CredentialsBar/CredentialsBar";

export default function Home() {
  const homeSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    additionalType: "http://www.wikidata.org/entity/Q170658",
    "@id": "https://www.abcdesign.bg/#official",
    name: "ABC Дизайн",
    description:
      "Архитектурно и BIM (БИМ) бюро в България (базирано във Варна), специализирано в архитектурно проектиране, BIM моделиране и координация с Revit (Ревит), консултации и обучения за България и международни проекти.",
    image: "https://www.abcdesign.bg/images/og-image.png",
    url: "https://www.abcdesign.bg",
    telephone: "+359888490761",
    founder: {
      "@type": "Person",
      "@id": "https://www.abcdesign.bg/about/#veselin-vasilev",
      name: "арх. Веселин Василев",
    },
    areaServed: [
      { "@type": "Country", name: "България" },
      { "@type": "City", name: "Варна" },
      { "@type": "Place", name: "Европа / Международно (Онлайн)" },
    ],
    knowsAbout: [
      "Архитектурно проектиране",
      "Architectural Design",
      "BIM проектиране и моделиране",
      "BIM Modeling",
      "BIM координация",
      "BIM Coordination & Clash Detection",
      "BIM консултации и внедряване",
      "BIM Consulting & Implementation",
      "Autodesk Revit",
      "Ревит",
      "Обучения по Revit и BIM",
      "Revit Training",
      "Revit Families & Templates",
      "Dynamo",
      "Building Energy Modeling (BEM)",
      "AutoCAD",
      "Bexel Manager",
      "Navisworks",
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
      <CredentialsBar />
      <ProjectsMap />
      <Contact />
    </>
  );
}
