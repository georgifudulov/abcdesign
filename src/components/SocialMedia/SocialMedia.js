import styles from "./SocialMedia.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook } from "@fortawesome/free-brands-svg-icons";
import Image from "next/image";

export default function SocialMedia() {
  return (
    <section className={styles.section}>
      <div className={styles.photo}>
        <Image src="/images/social_media.jpg" alt="Social media image" fill />
      </div>
      <div className={styles.text}>
        <h2 className={styles.heading}>Последвайте ни във Facebook</h2>
        <p className={styles.desc}>
          Там споделяме актуални проекти, полезни съвети и новини около нашата
          работа. Бъдете част от общността ни и вижте какво се случва зад
          кулисите – в реално време.
        </p>
        <a
          href="https://www.facebook.com/profile.php?id=100036755185842"
          className={styles.link}
        >
          <span className={styles.linktext}>Към Facebook</span>
          <span className={styles.icon}>
            <FontAwesomeIcon icon={faFacebook} size="2xl" />
          </span>
        </a>
      </div>
    </section>
  );
}
