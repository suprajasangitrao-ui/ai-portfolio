import React, { useContext } from "react";
import { motion } from "framer-motion";
import DarkModeToggle from "./DarkModeToggle";
import styles from "./Navbar.module.css";
import { ThemeContext } from "../theme/ThemeContext";

export default function Navbar({ activeSection, setActiveSection }) {
  const { darkMode } = useContext(ThemeContext);
  const links = [
    { name: "About", id: "home" },
    { name: "Education", id: "education" },
    { name: "Projects", id: "projects" },
    { name: "Achievements", id: "achievements" },
    { name: "Contact", id: "contact" },
  ];

  const handleNavClick = (id) => {
    setActiveSection(id);
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className={`${styles.navbar} ${darkMode ? styles.navbarDark : ""}`}
    >
      <div className={styles.inner}>
        <div className={styles.links}>
          {links.map((link) => (
            <span
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`${styles.link} ${darkMode ? styles.linkDark : ""} ${activeSection === link.id ? styles.active : ""}`}
              tabIndex={0}
              role="button"
              aria-label={`Go to ${link.name}`}
            >
              {link.name}
            </span>
          ))}
        </div>
        <DarkModeToggle className={styles.toggle} />
      </div>
    </motion.nav>
  );
}
