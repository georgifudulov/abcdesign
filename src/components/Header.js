"use client";
import Link from "next/link";
import "@/styles/header.css";
import Logo from "./Logo/Logo";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";

export default function Header() {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <>
      <header className="desktop-header">
        <Logo id="headerlogo" />
        <nav className="desktop-nav">
          <Link href="/">Начало</Link>
          <Link href="/services">Услуги</Link>
          <Link href="/projects">Проекти</Link>
          <Link href="/teachings">Обучения</Link>
          <Link href="/about">За нас</Link>
          <Link href="/en">EN</Link>
          <a className="mobile-contact-btn" href="tel:+359888490761">
            📞 +359 888 490 761
          </a>
        </nav>
        <a className="contact-btn" href="tel:+359888490761">
          <button className="contact">+359 888 490 761</button>
        </a>
      </header>
      <header className={`mobile-header ${navOpen ? "open" : ""}`}>
        <div className="top-mobile-header">
          <Logo id="headerlogo" onClick={() => setNavOpen(false)} />
          <button
            className="mobile-open-btn"
            onClick={() => setNavOpen((prev) => !prev)}
          >
            <FontAwesomeIcon icon={navOpen ? faXmark : faBars} />
          </button>
        </div>
        <nav
          className={`mobile-nav ${navOpen ? "open" : ""}`}
          onClick={() => setNavOpen((prev) => !prev)}
        >
          <Link href="/">Начало</Link>
          <Link href="/services">Услуги</Link>
          <Link href="/projects">Проекти</Link>
          <Link href="/teachings">Обучения</Link>
          <Link href="/about">За нас</Link>
          <Link href="/en">EN</Link>
          <a className="mobile-contact-btn" href="tel:+359888490761">
            📞 +359 888 490 761
          </a>
        </nav>
      </header>
    </>
  );
}
