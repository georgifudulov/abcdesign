import styles from "./Contact.module.css";
import ContactForm from "../ContactForm/ContactForm";
import Image from "next/image";

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <div className={styles.header}>
        <h4 className={styles.heading}>Започнете вашия проект сега</h4>
        <p className={styles.desc}>
          Свържете се с нас и ще отговорим до 24 часа!
        </p>
      </div>
      <div className={styles.content}>
        <div className={styles.container}>
          <Image src="/images/contact.png" alt="contact photo" fill  className={styles.image}/>
        </div>
        <div className={styles.contactform}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
