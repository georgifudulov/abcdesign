import Featured from "@/components/Featured/Featured";
// import styles from "./page.module.css";
import Hero from "@/components/Hero/Hero";
import Stats from "@/components/Stats/Stats";
import Info from "@/components/Info/Info";
import Contact from "@/components/Contact/Contact";
import ProjectsMap from "@/components/ProjectsMap/ProjectsMap";
import SocialMedia from "@/components/SocialMedia/SocialMedia";

export default function Home() {
  return (
    <>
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
