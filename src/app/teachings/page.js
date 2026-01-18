import TeachingHero from "@/components/TeachingHero/TeachingHero";
import LearnHow from "@/components/LearnHow/LearnHow";
import LearnWhat from "@/components/LearnWhat/LearnWhat";
import ContactCourse from "@/components/ContactCourse/ContactCourse";
import Contact from "@/components/Contact/Contact";

export default function Teachings() {
  return (
    <>
      <TeachingHero />
      <LearnWhat />
      <LearnHow />
      {/* <ContactCourse /> */}
      <Contact />
    </>
  );
}
