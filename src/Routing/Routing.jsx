import React from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "../component/Navbar";

import Home from "../pages/Home/Home";
import Skills from "../component/Skills";
import Projects from "../pages/Projects";
import About from "../component/AboutMe/About";
import Resume from "../component/Resume/Resume";
import Contact from "../Contact/Contact";

const Routing = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/skills" element={<Skills />} />
      <Route path="/navbar" element={<Navbar />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/about" element={<About />} />
      <Route path="/resume" element={<Resume />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
};

export default Routing;
