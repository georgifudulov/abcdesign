"use client";
import { useState } from "react";
import styles from "./Chat.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons";

export default function Chat() {
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const inlineCss = {
    user: {
      background: "rgba(17, 24, 39, 0.75)",
      color: "#f9fafb",
      alignSelf: "flex-end",
      borderTopRightRadius: "4px",
      border: "1px solid rgba(255,255,255,0.06)",
    },

    bot: {
      background: "rgba(255, 255, 255, 0.9)",
      color: "#111827",
      alignSelf: "flex-start",
      borderTopLeftRadius: "4px",
      border: "1px solid rgba(0,0,0,0.08)",
    },
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    const userMessage = { text: prompt, sender: "user" };
    setMessages((prev) => [...prev, userMessage]);
    setPrompt("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: prompt }),
      });

      if (!response.ok) {
        throw new Error("Network response was not OK");
      }

      const data = await response.json();
      const botMessage = { text: data.text, sender: "bot" };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Fetch error:", error);
      setMessages((prev) => [
        ...prev,
        { text: "Sorry, something went wrong", sender: "bot" },
      ]);
    } finally {
      setLoading(false);
    }
  };
  return (
    <section className={styles.chat}>
      <div className={styles.inbox}>
        <h2 className={styles.heading}>Имате въпроси?</h2>
        {messages.map((msg, index) => (
          <span
            key={index}
            className={styles.message}
            style={msg.sender == "bot" ? inlineCss.bot : inlineCss.user}
          >
            {msg.text}
          </span>
        ))}
        {loading && (
          <div className={styles.loading}>
            <span className={styles.dot}></span>
            <span className={styles.dot}></span>
            <span className={styles.dot}></span>
          </div>
        )}
      </div>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          disabled={loading}
          className={styles.input}
          required={true}
        />
        <button type="submit" disabled={loading} className={styles.submit}>
          <FontAwesomeIcon icon={faPaperPlane} />
        </button>
      </form>
    </section>
  );
}
