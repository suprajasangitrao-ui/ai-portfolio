import React, { useContext } from "react";
import { motion } from "framer-motion";
import styles from "./Education.module.css";
import { ThemeContext } from "../theme/ThemeContext";

export default function Education() {
  const { darkMode } = useContext(ThemeContext);
  return (
    <section id="education" className={`${styles.section} ${darkMode ? styles.sectionDark : ""}`}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        <h2 className={`${styles.title} ${darkMode ? styles.titleDark : ""}`}>Education</h2>
        <div className={styles.cards}>
          <div className={`${styles.card} ${darkMode ? styles.cardDark : ""}`}>
            <h3 className={`${styles.degree} ${darkMode ? styles.degreeDark : ""}`}>Bachelor of Technology (CSE - AI & ML)</h3>
            <p className={`${styles.school} ${darkMode ? styles.schoolDark : ""}`}>G. Narayanamma Institute of Technology and Science</p>
            <p className={`${styles.year} ${darkMode ? styles.yearDark : ""}`}>2023 – 2027</p>
            <p className={`${styles.score} ${darkMode ? styles.scoreDark : ""}`}>CGPA: <strong>9.21</strong></p>
          </div>
          <div className={`${styles.card} ${darkMode ? styles.cardDark : ""}`}>
            <h3 className={`${styles.degree} ${darkMode ? styles.degreeDark : ""}`}>Intermediate</h3>
            <p className={`${styles.school} ${darkMode ? styles.schoolDark : ""}`}>Narayana Junior College</p>
            <p className={`${styles.year} ${darkMode ? styles.yearDark : ""}`}>2021 – 2023</p>
            <p className={`${styles.score} ${darkMode ? styles.scoreDark : ""}`}>Aggregate: <strong>92%</strong></p>
          </div>
          <div className={`${styles.card} ${darkMode ? styles.cardDark : ""}`}>
            <h3 className={`${styles.degree} ${darkMode ? styles.degreeDark : ""}`}>Secondary Education</h3>
            <p className={`${styles.school} ${darkMode ? styles.schoolDark : ""}`}>Sister Nivedita School (CBSE)</p>
            <p className={`${styles.year} ${darkMode ? styles.yearDark : ""}`}>2011 – 2021</p>
            <p className={`${styles.score} ${darkMode ? styles.scoreDark : ""}`}>Aggregate: <strong>93.2%</strong></p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
