import React from "react";
import { motion } from "framer-motion";
import { FiDownload, FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-16 md:pt-20 dark:bg-gray-900 bg-white"
    >
      <div className="container mx-auto px-4 py-8 md:py-12 lg:py-24">
        <motion.div
          className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-8 md:gap-12 items-center"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* Left Column - Content */}
          <div className="text-center lg:text-left mt-8 lg:mt-0">
            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6"
              variants={itemVariants}
            >
              <span className="dark:text-white text-gray-800">Hi, I'm </span>
              <span className="bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
                Aman K.C
              </span>
            </motion.h1>

            <motion.h2
              className="text-lg sm:text-xl md:text-2xl font-medium mb-4 md:mb-6 dark:text-gray-300 text-gray-600"
              variants={itemVariants}
            >
              <span className="inline-block">
                <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                  Frontend Developer
                </span>{" "}
                & UI/UX Designer
              </span>
            </motion.h2>

            <motion.p
              className="text-base sm:text-lg md:text-xl mb-6 md:mb-8 dark:text-gray-400 text-gray-500 max-w-lg mx-auto lg:mx-0"
              variants={itemVariants}
            >
              I build exceptional digital experiences with modern technologies.
              Focused on creating intuitive and visually appealing interfaces.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start"
              variants={itemVariants}
            >
              <a
                href="#projects"
                className="px-5 py-2.5 sm:px-6 sm:py-3 bg-gradient-to-r from-purple-600 to-blue-500 text-white rounded-lg font-medium flex items-center justify-center gap-2 hover:shadow-lg transition-all duration-300 text-sm sm:text-base"
              >
                View My Work <FiArrowRight className="inline" />
              </a>

              <Link
                to="/resume"
                className="px-5 py-2.5 sm:px-6 sm:py-3 border-2 border-purple-500 dark:border-purple-400 dark:text-white text-gray-800 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-purple-50 dark:hover:bg-gray-800 transition-all duration-300 text-sm sm:text-base"
              >
                View Resume
              </Link>
            </motion.div>
          </div>

          {/* Right Column - Image/Illustration (shown first on mobile) */}
          <motion.div className="relative w-full" variants={itemVariants}>
            <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96 mx-auto relative">
              {/* Gradient background effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-blue-400 rounded-full blur-xl opacity-20 dark:opacity-30"></div>
              <div className="relative w-full h-full flex items-center justify-center">
                <div className="w-5/6 h-5/6 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden border-4 border-white dark:border-gray-800 shadow-xl">
                  {/* Profile image */}
                  <div className="w-full h-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center overflow-hidden">
                    <img
                      src="https://scontent.fktm8-1.fna.fbcdn.net/v/t39.30808-6/467325049_568288612449228_5500687570449322669_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=_0tiZrhrKtsQ7kNvwFXwW-S&_nc_oc=AdmVsBm_xC6pX--zCRwI0mKXLtfnVBBLIKWLZWKgYbJWyn6yReNXSxX2YjKWH8fbGOlhG0064zXTBo3n3In_icQb&_nc_zt=23&_nc_ht=scontent.fktm8-1.fna&_nc_gid=2RvauUe6FwWDsWRr_OjJmA&oh=00_AfWu83JxC4_ZytdbttPTZqCaeyOH_Y9o8NmvdrNC_E0c3g&oe=68A20709"
                      alt="Aman K.C"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating tech icons */}
            <div className="absolute -bottom-6 sm:-bottom-8 left-0 w-full flex justify-center">
              <div className="flex flex-wrap justify-center gap-2 sm:gap-3 dark:bg-gray-800 bg-white px-4 py-2 sm:px-6 sm:py-3 rounded-full shadow-lg max-w-xs sm:max-w-md">
                {["React", "Tailwind", "Figma", "Node"].map((tech) => (
                  <div
                    key={tech}
                    className="text-xs sm:text-sm font-medium px-2 sm:px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full"
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
