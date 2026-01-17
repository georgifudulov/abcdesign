import Link from "next/link";
import "@/styles/footer.css";
import Logo from "./Logo/Logo";
import GF from "./GF/GF";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLinkedin,
  faXTwitter,
  faFacebook,
} from "@fortawesome/free-brands-svg-icons";
import { faPhone, faEnvelope } from "@fortawesome/free-solid-svg-icons";

export default function Footer() {
  return (
    <footer>
      <div className="topfooter">
        <div className="topleft">
          <Logo id="footerlogo" />
          <p className="footerdescription">
            Архитектура с ясна идея и смисъл. Проекти и създадени за реалния
            живот.
          </p>
          <div className="socialmedia">
            <a
              href="https://linkedin.com"
              className="socialicon"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FontAwesomeIcon icon={faLinkedin} />
            </a>
            <a
              href="https://facebook.com"
              className="socialicon"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FontAwesomeIcon icon={faFacebook} />
            </a>
            <a
              href="https://x.com"
              className="socialicon"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter / X"
            >
              <FontAwesomeIcon icon={faXTwitter} />
            </a>
          </div>
        </div>
        <div className="topmiddle">
          <h5 className="title">Нашият Бизнес</h5>
          <ul role="list">
            <li>
              <Link href="/">Начало</Link>
            </li>
            <li>
              <Link href="/services">Услуги</Link>
            </li>
            <li>
              <Link href="/projects">Проекти</Link>
            </li>
            <li>
              <Link href="/teachings">Обучения</Link>
            </li>
            <li>
              <Link href="/about">За нас</Link>
            </li>
          </ul>
        </div>
        <div className="topright">
          <h5 className="title">Контакти</h5>
          <div className="contacts">
            <a href="tel:+359888490761" aria-label="Phone">
              <FontAwesomeIcon icon={faPhone} />
              <span className="contacttext">+359 888 490 761</span>
            </a>
            <a href="mailto:abc_design2006@yahoo.com" aria-label="Email">
              <FontAwesomeIcon icon={faEnvelope} />
              <span className="contacttext">abc_design2006@yahoo.com</span>
            </a>
          </div>
        </div>
      </div>
      <div className="bottomfooter">
        <GF />
        <span>Всички права запазени &copy;</span>
      </div>
    </footer>
  );
}
