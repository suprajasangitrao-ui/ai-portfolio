import React, { useState, useRef, useContext } from "react";
import { motion } from "framer-motion";
import { Bot, Send, X, Minimize2, MessageCircle } from "lucide-react";
import styles from "./AIChat.module.css";
import { ThemeContext } from "../theme/ThemeContext";

export default function AIChat() {
  const { darkMode } = useContext(ThemeContext);
  const [messages, setMessages] = useState([
    { role: "ai", text: "Hi! I'm your AI assistant. Ask me anything about Supraja's portfolio, projects, or AI!" },
  ]);
  const [input, setInput] = useState("");
  const [minimized, setMinimized] = useState(false);
  const [visible, setVisible] = useState(true);
  const inputRef = useRef(null);

  const faq = [
    {
      q: ["name", "who are you", "your name", "about you", "who is supraja"],
      a: "I'm Supraja Sangit Rao, a CSE (AI & ML) student, creative thinker, and problem solver.",
    },
    {
      q: ["education", "college", "where do you study", "degree", "qualification"],
      a: "I study Computer Science Engineering with a specialization in Artificial Intelligence and Machine Learning at G. Narayanamma Institute of Technology and Science.",
    },
    {
      q: ["projects", "your projects", "what have you built", "portfolio projects"],
      a: "My projects include SIRPAM Web (a platform for artisans), College Event Update Portal, and my personal portfolio website.",
    },
    {
      q: ["achievements", "certifications", "awards"],
      a: `Here are some of Supraja's achievements: 
- Adobe Campus Ambassador
- SAP Hackfest 2025 Finalist
- ICCCE Ideathon Winner
- Deputy Student Head – Documentation Committee @ WLC 2025

Certifications:
- Full Stack Development (IBM)
- SQL (Infosys Springboard)
- Java Programming (Infosys Springboard)
- Machine Learning (IBM)`,
    },
    {
      q: ["contact", "how to contact", "email", "reach you"],
      a: "You can contact me via the Contact section in my portfolio.",
    },
    {
      q: ["hobbies", "interests", "what do you like", "drawing", "badminton"],
      a: "I enjoy drawing and playing badminton—they help me stay expressive and focused.",
    },
    {
      q: ["sirpam", "about sirpam"],
      a: "SIRPAM is an AI-powered platform that helps artisans upload, transcribe, and translate their product details for global reach.",
    },
    {
      q: ["portfolio", "ai-portfolio", "what is portfolio project"],
      a: "My Personal Portfolio Website showcases my projects, skills, and achievements with an integrated AI assistant.",
    },
    {
      q: ["campus connect", "college event update portal"],
      a: "Campus Connect is a college event portal providing real-time updates on workshops, hackathons, and events.",
    },
  ];

  function getAnswer(question) {
    const q = question.toLowerCase();
    for (const item of faq) {
      if (item.q.some((k) => q.includes(k))) return item.a;
    }
    return "I'm here to help! Ask me about Supraja's education, projects, achievements, or contact info.";
  }

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages((msgs) => [
      ...msgs,
      { role: "user", text: input },
      { role: "ai", text: getAnswer(input) },
    ]);
    setInput("");
    inputRef.current?.focus();
  };

  return (
    <>
      {!visible && (
        <motion.button
          className={styles.floatingBtn}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          onClick={() => setVisible(true)}
        >
          <MessageCircle size={24} />
        </motion.button>
      )}

      {visible && (
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className={`${styles.chatbox} ${darkMode ? styles.chatboxDark : ""} ${minimized ? styles.minimized : ""}`}
          style={minimized ? { height: "3.2rem", width: "12rem" } : {}}
        >
          <div className={`${styles.header} ${darkMode ? styles.headerDark : ""}`}>
            <Bot size={20} />
            <span>AI Assistant</span>
            <button onClick={() => setMinimized((m) => !m)} className={styles.iconBtn}>
              <Minimize2 size={16} />
            </button>
            <button onClick={() => setVisible(false)} className={styles.iconBtn}>
              <X size={16} />
            </button>
          </div>

          {!minimized && (
            <>
              <div className={styles.body}>
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`${styles.message} ${msg.role === "user" ? styles.messageUser : ""} ${darkMode ? styles.messageDark : ""}`}
                  >
                    {msg.text}
                  </div>
                ))}
              </div>
              <div className={styles.inputRow}>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ask me anything..."
                  className={`${styles.input} ${darkMode ? styles.inputDark : ""}`}
                />
                <button onClick={handleSend} className={styles.sendBtn}>
                  <Send size={16} />
                </button>
              </div>
            </>
          )}
        </motion.div>
      )}
    </>
  );
}
