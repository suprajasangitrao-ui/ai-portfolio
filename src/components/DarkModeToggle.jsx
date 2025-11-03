import React, { useContext } from "react";
import { ThemeContext } from "../theme/ThemeContext";

export default function DarkModeToggle() {
  const { darkMode, setDarkMode } = useContext(ThemeContext);
  return (
    <button
      aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setDarkMode((d) => !d)}
      style={{
        background: darkMode ? "#22223b" : "#e0e7ff",
        color: darkMode ? "#fff" : "#22223b",
        border: "none",
        borderRadius: "9999px",
        padding: "0.5rem 1rem",
        fontWeight: "bold",
        boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
        cursor: "pointer",
        transition: "background 0.3s, color 0.3s",
        marginLeft: "1rem"
      }}
    >
      {darkMode ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}
