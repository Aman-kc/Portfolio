import { useState, useEffect } from "react";
import React from "react";
import {
  FiMenu,
  FiX,
  FiSun,
  FiMoon,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiFacebook,
  FiInstagram,
} from "react-icons/fi";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/projects" },
    { name: "Skills", href: "/skills" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const socialIcons = [
    {
      icon: <FiFacebook />,
      href: "https://www.facebook.com/amana.ke.si.686343/",
    },
    { icon: <FiInstagram />, href: "https://www.instagram.com/amankc49/" },
    { icon: <FiMail />, href: "kcaman49@gmail.com" },
    { icon: <FiGithub />, href: "https://github.com/amankc49" },
    { icon: <FiLinkedin />, href: "https://linkedin.com/in/amankc49" },
  ];

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "dark:bg-gray-900/90 bg-white/90 backdrop-blur-md shadow-sm"
          : "dark:bg-gray-900 bg-white"
      }`}
    >
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a
            href="#home"
            className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent"
          >
            Aman.
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <ul className="flex space-x-6">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="dark:text-gray-300 text-gray-700 hover:text-purple-600 dark:hover:text-purple-400 transition-colors font-medium"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center space-x-4 ml-6">
              {socialIcons.map((social, index) => (
                <a
                  key={index}
                  href={
                    social.href === "kcaman49@gmail.com"
                      ? `mailto:${social.href}`
                      : social.href
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dark:text-gray-300 text-gray-700 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                >
                  {social.icon}
                </a>
              ))}

              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full dark:text-gray-300 text-gray-700 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                aria-label="Toggle dark mode"
              >
                {darkMode ? <FiSun /> : <FiMoon />}
              </button>
            </div>
          </nav>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center space-x-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full dark:text-gray-300 text-gray-700 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <FiSun /> : <FiMoon />}
            </button>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-full dark:text-gray-300 text-gray-700 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <ul className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="block dark:text-gray-300 text-gray-700 hover:text-purple-600 dark:hover:text-purple-400 transition-colors font-medium py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex space-x-6 mt-6">
              {socialIcons.map((social, index) => (
                <a
                  key={index}
                  href={
                    social.href === "kcaman49@gmail.com"
                      ? `mailto:${social.href}`
                      : social.href
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dark:text-gray-300 text-gray-700 hover:text-purple-600 dark:hover:text-purple-400 transition-colors text-xl"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
