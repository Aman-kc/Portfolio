import React from "react";
import Navbar from "./Navbar";

const Skills = () => {
  return (
    <div>
      <Navbar />
      <div className="relative min-h-screen w-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-indigo-950 to-blue-900 py-16 px-2 overflow-hidden">
        {/* Glassmorphism Card */}
        <div className="flex flex-col items-center bg-gradient-to-br from-gray-800/80 via-indigo-900/80 to-blue-900/80 backdrop-blur-md rounded-3xl shadow-2xl p-10 w-full max-w-2xl animate-fade-in">
          {/* Animated Gradient Heading with Beautiful Font */}
          <h1 className="text-4xl font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-yellow-300 drop-shadow-lg mb-4 font-[Poppins,ui-sans-serif] animate-pulse">
            Skills<span className="text-yellow-300 animate-bounce">.</span>
          </h1>
          <p className="mb-8 text-lg text-gray-200 text-center flex items-center font-[Poppins,ui-sans-serif]">
            My top skills
            <span className="ml-2 animate-wave text-2xl">💡</span>
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 w-full">
            <div className="flex flex-col items-center bg-gradient-to-br from-yellow-400/20 via-gray-900/40 to-yellow-900/20 rounded-xl shadow p-6 hover:scale-105 transition-transform border-t-4 border-yellow-400">
              <span className="text-yellow-300 text-4xl mb-2">⚡</span>
              <span className="font-semibold text-yellow-100 font-[Poppins,ui-sans-serif]">
                JavaScript
              </span>
            </div>
            <div className="flex flex-col items-center bg-gradient-to-br from-blue-400/20 via-gray-900/40 to-blue-900/20 rounded-xl shadow p-6 hover:scale-105 transition-transform border-t-4 border-blue-400">
              <span className="text-cyan-300 text-4xl mb-2">⚛️</span>
              <span className="font-semibold text-cyan-100 font-[Poppins,ui-sans-serif]">
                React
              </span>
            </div>
            <div className="flex flex-col items-center bg-gradient-to-br from-fuchsia-400/20 via-gray-900/40 to-fuchsia-900/20 rounded-xl shadow p-6 hover:scale-105 transition-transform border-t-4 border-fuchsia-400">
              <span className="text-fuchsia-300 text-4xl mb-2">💨</span>
              <span className="font-semibold text-fuchsia-100 font-[Poppins,ui-sans-serif]">
                Tailwind CSS
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
