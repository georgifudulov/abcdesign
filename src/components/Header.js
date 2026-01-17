import Link from "next/link";
import "@/styles/header.css";
import Logo from "./Logo/Logo";

export default function Header() {
  return (
    <header>
      <Logo id="headerlogo" />
      <nav>
        <Link href="/">Начало</Link>
        <Link href="/services">Услуги</Link>
        <Link href="/projects">Проекти</Link>
        <Link href="/teachings">Обучения</Link>
        <Link href="/about">За нас</Link>
      </nav>
      <a className="contact-btn" href="tel:+359888490761">
        <button className="contact">+359 888 490 761</button>
      </a>
    </header>
  );
}
