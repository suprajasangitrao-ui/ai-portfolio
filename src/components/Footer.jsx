import React, { useContext } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github } from "lucide-react";
import styles from "./Footer.module.css";
import { ThemeContext } from "../theme/ThemeContext";

export default function Footer() {
  const { darkMode } = useContext(ThemeContext);
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className={`${styles.footer} ${darkMode ? styles.footerDark : ""}`}
    >
      <div className={styles.container}>
        <div className={styles.text}>
          <p className={`${styles.copyright} ${darkMode ? styles.copyrightDark : ""}`}>
            © {new Date().getFullYear()} Supraja Sangit Rao — Built with
            <span style={{ margin: "0 0.5rem" }}>💙</span> using React & CSS Modules
          </p>
          <p className={`${styles.accessibility} ${darkMode ? styles.accessibilityDark : ""}`}>
            Designed & animated with attention to accessibility.
          </p>
        </div>
        <div className={styles.social}>
          <a
            href="mailto:suprajasangitrao@gmail.com"
            aria-label="Email"
            className={`${styles.icon} ${darkMode ? styles.iconDark : ""}`}
          >
            <Mail size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/supraja-sangit-rao-/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={`${styles.icon} ${darkMode ? styles.iconDark : ""}`}
          >
            <Linkedin size={18} />
          </a>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className={`${styles.icon} ${darkMode ? styles.iconDark : ""}`}
          >
            <Github size={18} />
          </a>
        </div>
      </div>
    </motion.footer>
  );
}
