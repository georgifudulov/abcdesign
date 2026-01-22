import styles from "./Hero.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown } from "@fortawesome/free-solid-svg-icons";
import Facepile from "../Facepile/Facepile";
import Chat from "../Chat/Chat";

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <h1 className={styles.heading}>Архитектурни решения с визия</h1>
      <p className={styles.description}>
        Вярваме, че всеки наш клиент има право да живее не просто в къща или
        апартамент а в Свой Дом. Уникално кътче, скроено по твоя мярка и с
        уникален модел. Онова място, където създаваш семейство, отглеждаш деца,
        празнуваш с приятели и посрещаш старините си.
      </p>
      <div className={styles.faces}>
        <Facepile />
        <span className={styles.joined}>70+ Доволни клиенти</span>
      </div>
      <div className={styles.scroll}>
        <div className={styles.icon}>
          <FontAwesomeIcon icon={faArrowDown} />
        </div>
      </div>
      <div id="chat" className={styles.chat}>
        <Chat />
      </div>
    </section>
  );
}
