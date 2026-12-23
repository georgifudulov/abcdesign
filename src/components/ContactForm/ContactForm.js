"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import styles from "./ContactForm.module.css";
import MainButton from "@/components/MainButton/MainButton";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "Архитектурно проектиране",
    topic: "",
    message: "",
  });

  const [status, setStatus] = useState({ message: "", type: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ message: "Изпращане...", type: "info" });

    const payload = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      topic: formData.topic
        ? `[${formData.serviceType}] ${formData.topic}`
        : formData.serviceType,
      message: formData.message,
    };

    emailjs
      .send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_CONTACT_TEMPLATE_ID,
        payload,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_ID,
      )
      .then(() => {
        if (typeof window !== "undefined" && typeof window.gtag === "function") {
          window.gtag("event", "generate_lead", {
            form_name: "contact_form",
            inquiry_type: formData.serviceType,
          });
        }
        setStatus({
          message: "Успешно изпращане!",
          type: "success",
        });
        setFormData({
          name: "",
          email: "",
          phone: "",
          serviceType: "Архитектурно проектиране",
          topic: "",
          message: "",
        });
      })
      .catch((err) => {
        console.error(err);
        setStatus({
          message: "Неуспешно изпращане!",
          type: "error",
        });
      });
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.inputgroup}>
        <label htmlFor="name" className={styles.label}>
          Имена *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          className={styles.input}
          placeholder="Иван Иванов"
        />
      </div>
      <div className={styles.inputgrouprow}>
        <div className={styles.inputgroup}>
          <label htmlFor="phone" className={styles.label}>
            Телефон
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={styles.input}
            placeholder="+359888123456"
          />
        </div>
        <div className={styles.inputgroup}>
          <label htmlFor="email" className={styles.label}>
            Имейл *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className={styles.input}
            placeholder="ivan@example.com"
          />
        </div>
      </div>
      <div className={styles.inputgroup}>
        <label htmlFor="serviceType" className={styles.label}>
          Вид запитване
        </label>
        <select
          id="serviceType"
          name="serviceType"
          value={formData.serviceType}
          onChange={handleChange}
          className={styles.input}
        >
          <option value="Архитектурно проектиране">Архитектурно проектиране</option>
          <option value="BIM Услуги / Revit координация">BIM Услуги / Revit координация</option>
          <option value="Обучения по Revit и BIM">Обучения по Revit и BIM</option>
          <option value="Проучване / Консултация">Проучване / Консултация</option>
          <option value="Друго">Друго</option>
        </select>
      </div>
      <div className={styles.inputgroup}>
        <label htmlFor="topic" className={styles.label}>
          Заглавие
        </label>
        <input
          type="text"
          id="topic"
          name="topic"
          value={formData.topic}
          onChange={handleChange}
          className={styles.input}
          placeholder="Интериорен дизайн / BIM модел / Обучение"
        />
      </div>
      <div className={styles.inputgroup}>
        <label htmlFor="message" className={styles.label}>
          Детайли *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows="8"
          value={formData.message}
          onChange={handleChange}
          className={styles.textarea}
          placeholder="Кажете ни повече за вашия проект..."
        ></textarea>
      </div>
      <div className={styles.submitcontainer}>
        <MainButton
          href=""
          text="Изпращане"
          showArrow={false}
          asLink={false}
          type="submit"
          className={styles.submit}
        />
      </div>
      {status.message && (
        <div className={styles.statuscontainer}>
          <p className={`${styles.statusmessage} ${styles[status.type]}`}>
            {status.message}
          </p>
        </div>
      )}
    </form>
  );
}
