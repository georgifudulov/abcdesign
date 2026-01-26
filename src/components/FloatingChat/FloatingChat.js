"use client";
import { useState } from "react";
import Chat from "../Chat/Chat";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faComments, faTimes } from "@fortawesome/free-solid-svg-icons";
import styles from "./FloatingChat.module.css";

export default function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={styles.container}>
      <div
        className={styles.window}
        style={{ display: isOpen ? "flex" : "none" }}
      >
        <button
          className={styles.closebutton}
          onClick={() => setIsOpen(!isOpen)}
        >
          <FontAwesomeIcon icon={faTimes} />
        </button>
        <Chat isOpen={isOpen} />
      </div>
      <button className={styles.button} onClick={() => setIsOpen(!isOpen)}>
        <FontAwesomeIcon
          icon={isOpen ? faTimes : faComments}
          beat={!isOpen}
          size="lg"
        />
      </button>
    </div>
  );
}
