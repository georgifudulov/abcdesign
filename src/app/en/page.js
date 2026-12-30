import Link from "next/link";
import JsonLd from "@/components/JsonLd/JsonLd";
import BimShowcase from "@/components/BimShowcase/BimShowcase";
import styles from "./page.module.css";

export const metadata = {
  title: "BIM Services, Autodesk Revit Modeling & Architectural Design (Europe & Remote)",
  description:
    "ABC Design (Arch. Veselin Vasilev) provides ISO 19650 BIM modeling (LOD 200–400), clash detection (Navisworks & Bexel Manager), Revit families/templates, Building Energy Modeling (BEM), and live online Revit training for European and international teams.",
  alternates: {
    canonical: "/en",
  },
  openGraph: {
    type: "website",
    siteName: "ABC Design",
    title: "ABC Design – BIM Services, Revit Modeling & Architectural Design",
    description:
      "ISO 19650 BIM modeling (LOD 200–400), multi-discipline clash detection, Revit consulting, and live online BIM training led by Arch. Veselin Vasilev (20+ years experience).",
    locale: "en_US",
  },
};

const SERVICES = [
  {
    title: "Revit BIM Modeling (LOD 200–400)",
    desc: "Detailed architectural and multi-discipline BIM models in Autodesk Revit, construction documentation, quantity take-offs, and ISO 19650-aligned deliverables.",
  },
  {
    title: "BIM Coordination & Clash Detection",
    desc: "Model federation and clash matrices in Autodesk Navisworks and Bexel Manager, BCF issue tracking, and Common Data Environment (ACC / BIM 360) workflows.",
  },
  {
    title: "BIM Implementation, Families & Dynamo",
    desc: "Custom parametric Revit families, office templates, BEP setup, Dynamo workflow automation, and Building Energy Modeling (BEM) for sustainable design.",
  },
  {
    title: "Architectural Design & Live Revit Training",
    desc: "Full-scope residential, commercial, and hospitality architecture (110+ completed projects since 2006) plus tailored live online Revit & BIM training for teams.",
  },
];

const CREDENTIALS = [
  {
    label: "Founded 2006",
    detail: "20+ years in architectural design & BIM delivery, 110+ completed projects",
  },
  {
    label: "University & EDIH Lecturer",
    detail: "Lecturer at Varna Free University (VFU) & European Digital Innovation Hub (EDIH)",
  },
  {
    label: "Research & BEM",
    detail: "Published Building Energy Modeling (BEM) & Revit/Dynamo research (ResearchGate, ArCivE)",
  },
  {
    label: "Remote & EU-Ready",
    detail: "Seamless collaboration via Autodesk Construction Cloud, BIM 360, Navisworks & Bexel",
  },
];

export default function EnglishPage() {
  const enSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://www.abcdesign.bg/en/#service",
    name: "ABC Design – Architectural & BIM Studio",
    url: "https://www.abcdesign.bg/en",
    telephone: "+359888490761",
    email: "abc_design2006@yahoo.com",
    founder: {
      "@type": "Person",
      "@id": "https://www.abcdesign.bg/about/#veselin-vasilev",
      name: "Arch. Veselin Vasilev",
    },
    areaServed: ["Europe", "Bulgaria", "Remote / International"],
    availableLanguage: ["English", "Bulgarian"],
    knowsAbout: [
      "BIM Services",
      "ISO 19650",
      "Autodesk Revit Modeling (LOD 200-400)",
      "BIM Coordination",
      "Clash Detection",
      "Autodesk Navisworks",
      "Bexel Manager",
      "Revit Families & Templates",
      "Dynamo Automation",
      "Building Energy Modeling (BEM)",
      "Autodesk Construction Cloud",
      "Online Revit Training",
    ],
  };

  return (
    <div className={styles.wrapper}>
      <JsonLd data={enSchema} />

      <section className={styles.hero}>
        <span className={styles.badge}>
          Bulgaria &bull; Europe &bull; Remote BIM Partner
        </span>
        <h1 className={styles.title}>
          BIM Services, Autodesk Revit Modeling &amp; Architectural Design
        </h1>
        <p className={styles.subtitle}>
          Led by <strong>Arch. Veselin Vasilev</strong> (20+ years experience,
          110+ completed projects, VFU &amp; EDIH BIM lecturer). We support
          architectural studios, engineers, and developers with accurate Revit
          models, clash detection, and BIM implementation.
        </p>
        <div className={styles.actions}>
          <Link href="/#contact" className={styles.primaryBtn}>
            Request a Quote
          </Link>
          <a href="tel:+359888490761" className={styles.secondaryBtn}>
            Call +359 888 490 761
          </a>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>Core BIM &amp; Design Services</h2>
        <div className={styles.grid}>
          {SERVICES.map((service) => (
            <div key={service.title} className={styles.card}>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDesc}>{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <BimShowcase lang="en" />

      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>
          Leadership &amp; Verified Credentials
        </h2>
        <div className={styles.grid}>
          {CREDENTIALS.map((cred) => (
            <div key={cred.label} className={styles.credCard}>
              <h3 className={styles.cardTitle}>{cred.label}</h3>
              <p className={styles.cardDesc}>{cred.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.contactBox}>
        <h2 className={styles.contactTitle}>
          Discuss Your BIM or Revit Project
        </h2>
        <p className={styles.contactText}>
          Send us your scope, LOD requirements, or training goals and receive a
          tailored proposal within 1 business day.
        </p>
        <div className={styles.actions}>
          <a href="mailto:abc_design2006@yahoo.com" className={styles.primaryBtn}>
            abc_design2006@yahoo.com
          </a>
          <a
            href="https://www.linkedin.com/in/veselin-vasilev-a2530638/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondaryBtn}
          >
            LinkedIn Profile
          </a>
          <Link href="/#contact" className={styles.secondaryBtn}>
            Contact Form
          </Link>
        </div>
      </section>
    </div>
  );
}
