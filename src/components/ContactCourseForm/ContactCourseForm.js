"use client";

import { useState } from "react";
import emailjs from "@emailjs/browser";
import styles from "./ContactCourseForm.module.css";
import MainButton from "@/components/MainButton/MainButton";
import courses from "@/data/courses";

export default function ContactCourseForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    topic: "",
    message: "",
  });

  const [status, setStatus] = useState({ message: "", type: "" });
  const [selectedCourses, setSelectedCourses] = useState([]);

  const toggleCourse = (courseId) => {
    setSelectedCourses((prev) =>
      prev.includes(courseId)
        ? prev.filter((id) => id !== courseId)
        : [...prev, courseId],
    );
  };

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

    const allData = {
      ...formData,
      courses:
        selectedCourses.length > 0
          ? selectedCourses.join(", ")
          : "Няма избрани курсове",
    };

    emailjs
      .send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_COURSE_TEMPLATE_ID,
        allData,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_ID,
      )
      .then(() => {
        if (typeof window !== "undefined" && typeof window.gtag === "function") {
          window.gtag("event", "generate_lead", {
            form_name: "course_inquiry_form",
            courses_count: selectedCourses.length,
          });
        }
        setStatus({
          message: "Успешно изпращане!",
          type: "success",
        });
        setFormData({ name: "", email: "", phone: "", topic: "", message: "" });
        setSelectedCourses([]);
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
          Имена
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
            placeholder="+359123456789"
          />
        </div>
        <div className={styles.inputgroup}>
          <label htmlFor="email" className={styles.label}>
            Имейл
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
        <span className={styles.label}>Изберете курсове</span>
        <div className={styles.groupgrid}>
          {courses.map((group) => (
            <div key={group.id} className={styles.groupitem}>
              <span className={styles.groupname}>{group.group}</span>
              <div className={styles.courselist}>
                {group.courses.map((course, i) => (
                  <label key={i} className={styles.courseitem}>
                    <input
                      type="checkbox"
                      checked={selectedCourses.includes(course)}
                      onChange={() => toggleCourse(course)}
                      className={styles.defaultcheckmark}
                    />
                    <span className={styles.customcheckmark}></span>
                    <span className={styles.coursename}>{course}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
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
          placeholder="Запитване за уроци по Revit"
        />
      </div>
      <div className={styles.inputgroup}>
        <label htmlFor="message" className={styles.label}>
          Детайли
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows="8"
          value={formData.message}
          onChange={handleChange}
          className={styles.textarea}
          placeholder="Задайте вашите въпроси..."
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
