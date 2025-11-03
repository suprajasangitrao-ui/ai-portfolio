import React, { useContext } from "react";
import { motion } from "framer-motion";
import styles from "./Projects.module.css";
import { ThemeContext } from "../theme/ThemeContext";

export default function Projects() {
  const { darkMode } = useContext(ThemeContext);
  const projects = [
    {
      title: "SIRPAM",
      description:
        "A web platform for artisans to upload voice and image product details that get auto-translated and displayed for buyers.",
      tech: ["React","Firebase", "AI", "Translation APIs"],
    },
    {
      title: "Campus Connect Portal",
      description:
        "A platform for college students to get real-time updates on workshops, hackathons, and events.",
      tech: ["React", "Firebase", "Node.js"],
    },
    {
      title: "Personal Portfolio Website",
      description:
        "A responsive portfolio showcasing my projects, skills, and achievements with integrated AI chat assistant.",
      tech: ["React", "CSS Modules", "Vite"],
    },
  ];

  return (
    <section
      id="projects"
      className={`${styles.section} ${
        darkMode ? styles.sectionDark : ""
      }`}
    >
      <div>
        <h2
          className={`${styles.title} ${darkMode ? styles.titleDark : ""}`}
        >
          Projects
        </h2>
        <div className={styles.grid}>
          {projects.map((p, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              className={`${styles.card} ${darkMode ? styles.cardDark : ""}`}
            >
              <h3
                className={`${styles.projectTitle} ${
                  darkMode ? styles.projectTitleDark : ""
                }`}
              >
                {p.title}
              </h3>
              <p
                className={`${styles.description} ${
                  darkMode ? styles.descriptionDark : ""
                }`}
              >
                {p.description}
              </p>
              <div className={styles.tags}>
                {p.tech.map((tag, i) => (
                  <span
                    key={i}
                    className={`${styles.tag} ${darkMode ? styles.tagDark : ""}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
