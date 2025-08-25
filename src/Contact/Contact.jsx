import React from "react";
import { FiMail, FiPhone, FiLinkedin, FiFacebook } from "react-icons/fi";

const Contact = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-gray-900 dark:via-purple-900 dark:to-blue-900 py-12">
      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl p-10 max-w-md w-full animate-fade-in">
        <h1 className="text-4xl font-extrabold text-center mb-4 bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 bg-clip-text text-transparent drop-shadow-lg">
          Contact Me
        </h1>
        <p className="text-center text-lg text-gray-700 dark:text-gray-200 mb-8">
          I'd love to hear from you! Feel free to reach out using any of the
          methods below.
        </p>
        <div className="space-y-4">
          <a
            href="mailto:kcaman49@gmail.com"
            className="flex items-center gap-3 px-5 py-3 rounded-xl bg-gradient-to-r from-purple-200 to-blue-200 dark:from-purple-800 dark:to-blue-800 text-gray-800 dark:text-white font-medium shadow hover:scale-105 transition-transform"
          >
            <FiMail className="text-xl text-purple-600 dark:text-purple-300" />{" "}
            kcaman49@gmail.com
          </a>
          <a
            href="tel:+9779808039410"
            className="flex items-center gap-3 px-5 py-3 rounded-xl bg-gradient-to-r from-pink-200 to-purple-200 dark:from-pink-800 dark:to-purple-800 text-gray-800 dark:text-white font-medium shadow hover:scale-105 transition-transform"
          >
            <FiPhone className="text-xl text-pink-500 dark:text-pink-300" />{" "}
            +977 9808039410
          </a>
          <a
            href="https://linkedin.com/in/amankc49"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-200 to-purple-200 dark:from-blue-800 dark:to-purple-800 text-gray-800 dark:text-white font-medium shadow hover:scale-105 transition-transform"
          >
            <FiLinkedin className="text-xl text-blue-600 dark:text-blue-300" />{" "}
            linkedin.com/in/amankc49
          </a>
          <a
            href="https://www.facebook.com/amana.ke.si.686343/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-100 to-pink-100 dark:from-blue-900 dark:to-pink-900 text-gray-800 dark:text-white font-medium shadow hover:scale-105 transition-transform"
          >
            <FiFacebook className="text-xl text-blue-500 dark:text-blue-300" />{" "}
            facebook.com/amana.ke.si.686343
          </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
