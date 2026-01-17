import Link from "next/link";
import styles from "./Logo.module.css";

export default function Logo({ id = "default" }) {
  return (
    <Link href="/" className={styles.logo} id={id}>
      <img src="/images/logo_blank.png" className={styles.image} />
    </Link>
  );
}
