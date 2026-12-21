import styles from "./Contact.module.css";
import ContactForm from "../ContactForm/ContactForm";
import Image from "next/image";

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <div className={styles.header}>
        <h4 className={styles.heading}>Започнете сега</h4>
        <p className={styles.desc}>
          Свържете се с нас и ще отговорим до 24 часа! Или се обадете директно:{" "}
          <a
            href="tel:+359888490761"
            style={{ color: "inherit", fontWeight: 600, textDecoration: "underline" }}
          >
            +359 888 490 761
          </a>
        </p>
      </div>
      <div className={styles.content}>
        <div className={styles.container}>
          <Image
            src="/images/contact.png"
            alt="Контакт с ABC Дизайн"
            fill
            sizes="(max-width: 900px) 100vw, 45vw"
            className={styles.image}
          />
        </div>
        <div className={styles.contactform}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
