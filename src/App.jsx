
import React, { useEffect, useState } from "react";

import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Skills from "./pages/Skills/Skills";
import Projects from "./pages/Projects/Projects";
import Certifications from "./pages/Certifications/Certifications";
import Internships from "./pages/Internships/Internships";
import Contact from "./pages/Contact/Contact";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {

  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {

    const sections = document.querySelectorAll("section[id], header[id]");

    const observer = new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }

        });

      },
      {
        rootMargin: "-30% 0px -60% 0px"
      }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();

  }, []);

  return (
    <div className="portfolio">

      <Home />

      <About />

      <Skills />

      <Projects />

      <Certifications />

      <Internships />

      <Contact />

      <Footer />

      <Navbar active={activeSection} />

    </div>
  );
}

export default App;
