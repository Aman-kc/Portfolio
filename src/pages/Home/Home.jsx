import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../../component/Navbar";

import Skills from "../../component/Skills";
import Projects from "../Projects";
import About from "../../component/AboutMe/About";
import HeroSection from "../../component/Hero_Section";
import Contact from "../../Contact/Contact";

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.state && location.state.scrollTo) {
      const el = document.getElementById(location.state.scrollTo);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });
        }, 100); // wait for DOM
      }
    }
  }, [location]);

  return (
    <div>
      <Navbar />
      <HeroSection />
      <Skills />
      <Projects/>
      <About />
      <Contact />
    </div>
  );
};

export default Home;
