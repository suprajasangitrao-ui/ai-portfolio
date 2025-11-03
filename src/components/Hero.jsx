import React, { useContext } from "react";
import { motion } from "framer-motion";
import styles from "./Hero.module.css";
import { ThemeContext } from "../theme/ThemeContext";

export default function Hero({ setActiveSection }) {
  const { darkMode } = useContext(ThemeContext);
  return (
    <section
      id="home"
      className={`${styles.hero} ${darkMode ? styles.heroDark : ""}`}
    >
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className={`${styles.heading} ${darkMode ? styles.headingDark : ""}`}
      >
        Hi, I'm{" "}
        <span className={styles.gradientText}>Supraja Sangit Rao</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
        className={`${styles.subtitle} ${darkMode ? styles.subtitleDark : ""}`}
      >
        CSE (AI & ML) Student | Creative Thinker | Problem Solver 💡
      </motion.h2>

      {/* About paragraph */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className={`${styles.about} ${darkMode ? styles.aboutDark : ""}`}
      >
        I’m a passionate learner pursuing
        <span
          style={{
            color: darkMode ? "#7c3aed" : "#2563eb",
            fontWeight: "500",
          }}
        >
          {" "}
          Computer Science Engineering with a specialization in Artificial
          Intelligence and Machine Learning at G. Narayanamma Institute of Technology and Science

        </span><br />
        . I love exploring how intelligent systems can make technology more
        meaningful and human.
        My curiosity drives me to build innovative projects that blend
        creativity and logic — like <strong>SIRPAM</strong>, an AI-based
        platform for artisans, and a real-time event update portal for students.
        <br />
        Outside academics, I enjoy <strong>drawing</strong>  and{" "}
        <strong>badminton</strong> — they help me stay expressive and
        focused.
       
        I believe in growing through exploration, teamwork, and constant
        learning — and I’m excited to keep pushing boundaries in the world of AI
        and innovation.
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className={styles.cta}
      >
        <button
          className={`${styles.button} ${styles.buttonPrimary} ${darkMode ? styles.buttonDark : ""}`}
          onClick={() => setActiveSection && setActiveSection("projects")}
        >
          View My Work
        </button>
        <button
          className={`${styles.button} ${styles.buttonSecondary} ${darkMode ? styles.buttonDark : ""}`}
          onClick={() => setActiveSection && setActiveSection("contact")}
        >
          Contact Me
        </button>
      </motion.div>

      {/* Floating background animation (creative touch) */}
      <motion.div
        className={`${styles.blob} ${styles.blobBlue}`}
        initial={{ scale: 0.8 }}
        animate={{ scale: 1.1 }}
        transition={{
          repeat: Infinity,
          repeatType: "reverse",
          duration: 6,
          ease: "easeInOut",
        }}
      ></motion.div>
      <motion.div
        className={`${styles.blob} ${styles.blobPurple}`}
        initial={{ scale: 1 }}
        animate={{ scale: 1.2 }}
        transition={{
          repeat: Infinity,
          repeatType: "reverse",
          duration: 7,
          ease: "easeInOut",
        }}
      ></motion.div>
    </section>
  );
}
