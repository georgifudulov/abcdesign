import styles from "./ContactCourse.module.css";
import ContactCourseForm from "../ContactCourseForm/ContactCourseForm";
import Image from "next/image";

export default function ContactCourse() {
  return (
    <section id="contact" className={styles.section}>
      <div className={styles.header}>
        <h4 className={styles.heading}>Започнете вашия курс сега</h4>
        <p className={styles.desc}>
          Свържете се с нас и ще отговорим до 24 часа!
        </p>
      </div>
      <div className={styles.content}>
        <div className={styles.container}>
          <Image
            src="/images/teachings_laptop.jpg"
            alt="course contact photo"
            fill
            className={styles.image}
          />
        </div>
        <div className={styles.contactform}>
          <ContactCourseForm />
        </div>
      </div>
    </section>
  );
}
