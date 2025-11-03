import React, { useContext } from "react";
import { motion } from "framer-motion";
import styles from "./Achievements.module.css";
import { ThemeContext } from "../theme/ThemeContext";

const achievements = [
  "Adobe Campus Ambassador",
  "SAP Hackfest 2025 – Finalist",
  "ICCCE Ideathon Winner",
  "Deputy Student Head – Documentation Committee @ WLC 2025",
];

const certifications = [
  "Full Stack Development – IBM",
  "SQL – Infosys Springboard",
  "Java Programming – Infosys Springboard",
  "Machine Learning – IBM",
];

export default function Achievements() {
  const { darkMode } = useContext(ThemeContext);
  return (
    <section
      id="achievements"
      className={`${styles.section} ${
        darkMode ? styles.sectionDark : ""
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        <h2
          className={`${styles.title} ${
            darkMode ? styles.titleDark : ""
          }`}
        >
          Achievements & Certifications
        </h2>
        <div className={styles.cards}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className={`${styles.card} ${
              darkMode ? styles.cardDark : ""
            }`}
          >
            <div
              className={`${styles.cardTitle} ${
                darkMode ? styles.cardTitleDark : ""
              }`}
            >
              Achievements
            </div>
            <ul
              className={`${styles.cardList} ${
                darkMode ? styles.cardListDark : ""
              }`}
            >
              {achievements.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 + i * 0.1 }}
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className={`${styles.card} ${
              darkMode ? styles.cardDark : ""
            }`}
          >
            <div
              className={`${styles.cardTitle} ${
                darkMode ? styles.cardTitleDark : ""
              }`}
            >
              Certifications
            </div>
            <ul
              className={`${styles.cardList} ${
                darkMode ? styles.cardListDark : ""
              }`}
            >
              {certifications.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 + i * 0.1 }}
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
