import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";
import styles from "./MainButton.module.css";

export default function MainButton({
  href = "#hero",
  text,
  showArrow = false,
  asLink = false,
  type = "",
}) {
  return (
    <>
      {asLink ? (
        <Link href={href} className={styles.link}>
          <span className={styles.linktext}>{text}</span>

          {showArrow && (
            <span className={styles.icon}>
              <FontAwesomeIcon icon={faArrowUp} />
            </span>
          )}
        </Link>
      ) : (
        <button type={type} className={styles.button}>
          <span className={styles.linktext}>{text}</span>

          {showArrow && (
            <span className={styles.icon}>
              <FontAwesomeIcon icon={faArrowUp} />
            </span>
          )}
        </button>
      )}
    </>
  );
}
