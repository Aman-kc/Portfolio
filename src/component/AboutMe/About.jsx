import React from "react";

const About = () => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden py-12 px-2 bg-gradient-to-b from-gray-900 via-indigo-950 to-blue-900">
      {/* Rising moon effect */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 mb-[-60px] z-0">
        <div className="w-60 h-60 bg-gradient-radial from-yellow-200 via-yellow-100 to-transparent rounded-full opacity-80 shadow-2xl"></div>
      </div>
      <div className="flex flex-col items-center bg-white/80 dark:bg-gray-900/80 rounded-2xl shadow-xl p-8 w-full max-w-xl z-10">
        <img
          src="https://scontent.fktm8-1.fna.fbcdn.net/v/t39.30808-6/467325049_568288612449228_5500687570449322669_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=_0tiZrhrKtsQ7kNvwFXwW-S&_nc_oc=AdmVsBm_xC6pX--zCRwI0mKXLtfnVBBLIKWLZWKgYbJWyn6yReNXSxX2YjKWH8fbGOlhG0064zXTBo3n3In_icQb&_nc_zt=23&_nc_ht=scontent.fktm8-1.fna&_nc_gid=2RvauUe6FwWDsWRr_OjJmA&oh=00_AfWu83JxC4_ZytdbttPTZqCaeyOH_Y9o8NmvdrNC_E0c3g&oe=68A20709"
          alt="Aman K.C"
          className="w-28 h-28 rounded-full border-4 border-yellow-200 shadow-lg object-cover mb-4 z-10"
        />
        <h1 className="text-3xl font-extrabold text-blue-600 mb-2 drop-shadow">
          About Me
        </h1>
        <p className="text-lg text-gray-700 text-center leading-relaxed">
          Hi, I'm <span className="font-bold text-blue-500">Aman K.C</span>, a
          passionate web developer with a knack for creating dynamic and
          responsive web applications.
          <br />I temporarily reside in{" "}
          <span className="font-semibold text-purple-500">
            Makalbari, Kathmandu
          </span>
          .<br />I am pursuing a{" "}
          <span className="font-semibold text-cyan-600">
            Bachelor's degree in Computer Applications
          </span>{" "}
          at Tribhuvan University.
          <br />I love{" "}
          <span className="font-semibold text-blue-400">coding</span>, learning
          new technologies, and sharing knowledge with others.
          <br />
          In my free time, I enjoy exploring the latest trends in web
          development and contributing to open-source projects.
        </p>
      </div>
    </div>
  );
};

export default About;
