import "@/styles/notFound.css";
import MainButton from "@/components/MainButton/MainButton";

export default function NotFound() {
  return (
    <section className="not-found-wrapper">
      <div className="not-found-image">
        <img src="/images/not_found.png" alt="Not found image" />
      </div>
      <p>Страницата не е намерена</p>
      <MainButton
        href="/"
        text="Върни се в Началото"
        showArrow={true}
        asLink={true}
      />
    </section>
  );
}
