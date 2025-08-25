import React from "react";
import Navbar from "../component/Navbar";

const Projects = () => {
  return (
    <div>
      <Navbar />
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-pink-200 via-yellow-100 via-40% to-blue-200 dark:from-purple-900 dark:via-blue-900 dark:to-pink-900 py-16 px-4">
        <div className="bg-white/80 dark:bg-gray-900/80 p-8 rounded-3xl shadow-2xl mx-auto max-w-3xl w-full">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-fuchsia-500 to-yellow-500 mb-4 drop-shadow-lg text-center">
            Projects
          </h1>
          <p className="mb-8 text-lg text-gray-700 dark:text-gray-200 text-center">
            Here are some of my featured projects:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 w-full">
            <div className="bg-gradient-to-br from-blue-200 via-white to-pink-100 dark:from-blue-900 dark:via-gray-900 dark:to-pink-900 rounded-2xl shadow-lg p-6 flex flex-col items-center hover:scale-105 transition-transform border-t-4 border-blue-300">
              <span className="text-4xl mb-2">💼</span>
              <h2 className="font-bold text-blue-600 dark:text-blue-300 mb-1">
                Portfolio
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-sm text-center">
                A personal portfolio website to showcase my work and skills.
              </p>
            </div>
            <div className="bg-gradient-to-br from-pink-100 via-white to-yellow-100 dark:from-pink-900 dark:via-gray-900 dark:to-yellow-900 rounded-2xl shadow-lg p-6 flex flex-col items-center hover:scale-105 transition-transform border-t-4 border-pink-300">
              <span className="text-4xl mb-2">🎬</span>
              <h2 className="font-bold text-pink-600 dark:text-pink-300 mb-1">
                CSS Animation
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-sm text-center">
                Creative CSS animations for interactive web experiences.
              </p>
            </div>
            <div className="bg-gradient-to-br from-yellow-100 via-white to-blue-100 dark:from-yellow-900 dark:via-gray-900 dark:to-blue-900 rounded-2xl shadow-lg p-6 flex flex-col items-center hover:scale-105 transition-transform border-t-4 border-yellow-300">
              <span className="text-4xl mb-2">📱</span>
              <h2 className="font-bold text-yellow-600 dark:text-yellow-300 mb-1">
                Responsive Web Design
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-sm text-center">
                Modern, mobile-friendly layouts for all devices.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;
