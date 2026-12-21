import styles from "./Hero.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown } from "@fortawesome/free-solid-svg-icons";
import Facepile from "../Facepile/Facepile";
import Image from "next/image";
import MainButton from "../MainButton/MainButton";

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.text}>
        <h1 className={styles.heading}>
          Архитектурни решения&nbsp;с&nbsp;визия
        </h1>
        <p className={styles.description}>
          Ние от АВС Дизайн вярваме, че всеки наш клиент има право да живее не
          просто в къща или апартамент, а в Свой Дом. Уникално кътче, скроено по
          твоя мярка, създадено по твой уникален модел. Онова място, където
          създаваш семейство, отглеждаш деца, празнуваш с приятели и посрещаш
          старините.
        </p>
        <p className={styles.description}>
          Винаги сме се опитвали да имаме индивидуален подход към клиентите си.
          Да усетим техните желания и да им дадем това, от което имат нужда.
          Съчетаваме над 20 години архитектурен опит със съвременни BIM и Revit
          технологии за проекти в България и чужбина.
        </p>
        <div className={styles.ctaRow}>
          <MainButton
            href="#contact"
            text="Поискай консултация"
            showArrow={true}
            asLink={true}
          />
          <MainButton
            href="/services"
            text="BIM & Revit услуги"
            showArrow={true}
            asLink={true}
          />
        </div>
        <div className={styles.scroll}>
          <div className={styles.icon}>
            <FontAwesomeIcon icon={faArrowDown} />
          </div>
        </div>
      </div>
      <div className={styles.photocontainer}>
        <div className={styles.faces}>
          <Facepile />
          <span className={styles.joined}>70+ Доволни клиенти</span>
        </div>
        <Image
          src="/images/main_photo.png"
          fill
          priority
          sizes="(max-width: 800px) 320px, 500px"
          alt="Архитектурно и BIM проектиране – ABC Дизайн"
          className={styles.image}
        />
      </div>
    </section>
  );
}
