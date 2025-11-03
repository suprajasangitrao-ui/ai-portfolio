import React, { useContext } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Linkedin } from "lucide-react";
import styles from "./Contact.module.css";
import { ThemeContext } from "../theme/ThemeContext";

export default function Contact() {
  const { darkMode } = useContext(ThemeContext);
  return (
    <section
      id="contact"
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
          className={`${styles.title} ${darkMode ? styles.titleDark : ""}`}
        >
          Contact Me
        </h2>
        <p className={`${styles.text} ${darkMode ? styles.textDark : ""}`}>
          I’d love to connect! Feel free to reach out for collaborations,
          opportunities, or just a friendly chat.
        </p>
        <div className={styles.contacts}>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className={styles.contactRow}
          >
            <Phone
              className={`${styles.icon} ${darkMode ? styles.iconDark : ""}`}
            />
            <a
              href="tel:+919390343562"
              className={`${styles.link} ${darkMode ? styles.linkDark : ""}`}
            >
              +91 93903435622
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className={styles.contactRow}
          >
            <Mail
              className={`${styles.icon} ${darkMode ? styles.iconDark : ""}`}
            />
            <a
              href="mailto:suprajasangitrao@gmail.com"
              className={`${styles.link} ${darkMode ? styles.linkDark : ""}`}
            >
              suprajasangitrao@gmail.com
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className={styles.contactRow}
          >
            <Linkedin
              className={`${styles.icon} ${darkMode ? styles.iconDark : ""}`}
            />
            <a
              href="https://www.linkedin.com/in/supraja-sangit-rao-/"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.link} ${darkMode ? styles.linkDark : ""}`}
            >
              LinkedIn Profile
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
