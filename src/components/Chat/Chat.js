"use client";
import { useState, useRef, useEffect } from "react";
import styles from "./Chat.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane } from "@fortawesome/free-solid-svg-icons";

export default function Chat({ isOpen }) {
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState([]); // This stores { role, text }
  const [loading, setLoading] = useState(false);

  const inlineCss = {
    user: {
      background: "rgba(17, 24, 39, 0.75)",
      color: "#f9fafb",
      alignSelf: "flex-end",
      borderTopRightRadius: "4px",
      border: "1px solid rgba(255,255,255,0.06)",
    },
    model: {
      background: "rgba(255, 255, 255, 0.9)",
      color: "#111827",
      alignSelf: "flex-start",
      borderTopLeftRadius: "4px",
      border: "1px solid rgba(0,0,0,0.08)",
    },
  };

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      sendInitialGreeting();
    }
  }, [isOpen]);

  const sendInitialGreeting = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message:
            "Здравей! Представи се накратко и ме попитай какъв проект планирам.",
          history: [],
        }),
      });

      const data = await response.json();
      setMessages([{ role: "model", text: data.text }]);
    } catch (error) {
      console.error("Initial greet error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          text: "Съжалявам, възникна грешка. Моля опитайте отново.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const currentPrompt = prompt.trim(); // Capture prompt immediately
    if (!currentPrompt || loading) return;

    // 1. Prepare the messages for the UI
    const userMessage = { role: "user", text: currentPrompt };

    // 2. Format history BEFORE updating state
    // We send the current 'messages' array as history because
    // the backend's .sendMessage(message) will append the new message itself.
    // const historyForAPI = messages.map((msg) => ({
    //   role: msg.role,
    //   parts: [{ text: msg.text }],
    // }));

    const historyForAPI = messages.slice(-4).map((msg) => ({
      role: msg.role,
      parts: [{ text: msg.text }],
    }));

    // 3. Update UI and clear input
    setMessages((prev) => [...prev, userMessage]);
    setPrompt("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: currentPrompt, // The new message
          history: historyForAPI, // Everything that happened before
        }),
      });

      if (!response.ok) throw new Error("Network response was not OK");

      const data = await response.json();

      // 4. Use functional update to ensure we don't overwrite
      // messages if the user somehow sent another one.
      const botMessage = { role: "model", text: data.text };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Fetch error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          text: "Съжалявам, възникна грешка. Моля опитайте отново.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={styles.chat}>
      <div className={styles.heading}>
        <h2 className={styles.title}>Имате въпроси?</h2>
        <p className={styles.topdesc}>
          Попитайте нашия виртуален архитектурен консултант
        </p>
      </div>
      <div className={styles.inbox} ref={scrollRef}>
        {messages.map((msg, index) => (
          <span
            key={index}
            className={styles.message}
            style={msg.role === "model" ? inlineCss.model : inlineCss.user}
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
          placeholder="Напишете вашето съобщение..."
        />
        <button type="submit" disabled={loading} className={styles.submit}>
          <FontAwesomeIcon icon={faPaperPlane} />
        </button>
      </form>
    </section>
  );
}
