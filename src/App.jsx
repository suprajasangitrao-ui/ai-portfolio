import { useState } from "react";
import { ThemeProvider } from "./theme/ThemeContext";
import Navbar from "./components/navbar";
import Hero from "./components/Hero";
import Education from "./components/Education";
import Projects from "./components/projects";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import AIChat from "./components/AIChat";

function App() {
  const [activeSection, setActiveSection] = useState("home");

  return (
    <ThemeProvider>
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      {activeSection === "home" && <Hero setActiveSection={setActiveSection} />}
      {activeSection === "education" && <Education />}
      {activeSection === "projects" && <Projects />}
      {activeSection === "achievements" && <Achievements />}
      {activeSection === "contact" && <Contact />}
      <AIChat />
    </ThemeProvider>
  );
}

export default App;


