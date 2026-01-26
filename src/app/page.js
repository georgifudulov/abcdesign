import Featured from "@/components/Featured/Featured";
// import styles from "./page.module.css";
import Hero from "@/components/Hero/Hero";
import Stats from "@/components/Stats/Stats";
import Faq from "@/components/Faq/Faq";
import Info from "@/components/Info/Info";
import Contact from "@/components/Contact/Contact";
import ProjectsMap from "@/components/ProjectsMap/ProjectsMap";

export default function Home() {
  return (
    <>
      <Hero />
      <Featured />
      <Info />
      <Stats />
      <Faq />
      {/* <ProjectsMap /> */}
      <Contact />
    </>
  );
}
