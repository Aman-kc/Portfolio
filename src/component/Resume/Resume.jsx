import React from "react";
import { FiDownload } from "react-icons/fi";

const Resume = () => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-200 via-pink-100 to-blue-200 dark:from-gray-900 dark:via-purple-900 dark:to-blue-900 flex items-center justify-center py-12">
      <div className="bg-white dark:bg-gray-900 p-10 rounded-3xl shadow-2xl max-w-2xl w-full animate-fade-in">
        <h1 className="text-5xl font-extrabold text-center my-8 bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 bg-clip-text text-transparent drop-shadow-lg">
          Resume
        </h1>
        <p className="text-center text-lg mb-6 text-gray-700 dark:text-gray-200">
          Here you can find my{" "}
          <span className="font-semibold text-purple-600 dark:text-purple-300">
            resume
          </span>{" "}
          and download it for your reference.
        </p>
        <div className="flex justify-center mb-8">
          <img
            src="/src/assets/Resume.png"
            alt="Resume Thumbnail"
            className="w-48 h-64 object-cover rounded-xl shadow-lg border-4 border-purple-300 dark:border-purple-700 bg-white dark:bg-gray-800"
          />
        </div>
        <div className="flex justify-center">
          <a
            href="/resume.pdf"
            download
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-500 text-white rounded-xl font-bold flex items-center gap-3 shadow-md hover:scale-105 hover:shadow-xl transition-all duration-300 text-lg"
          >
            <FiDownload className="text-2xl" /> Download CV
          </a>
        </div>
      </div>
    </div>
  );
};

export default Resume;
