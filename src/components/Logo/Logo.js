import Link from "next/link";
import styles from "./Logo.module.css";

export default function Logo({ id = "default", onClick }) {
  return (
    <Link href="/" className={styles.logo} id={id} onClick={onClick}>
      <img src="/images/logo_inverted_blank_stretched_horizontal.png" className={styles.image} />
    </Link>
  );
}
