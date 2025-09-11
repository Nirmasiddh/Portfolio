import React from "react";
import {
  FaCss3,
  FaHtml5,
  FaJs,
  FaReact,
  FaDatabase,
} from "react-icons/fa";
import { SiCplusplus } from "react-icons/si";

const Experience = () => {
  return (
    <div id="Experience" className="p-10 md:p-24">
      <h1 className="text-2xl md:text-4xl text-white font-bold mb-10">
        Experience
      </h1>

      {/* Main container: icons left + experience cards right */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        
        {/* Left side - skills icons */}
        <div className="grid grid-cols-3 gap-8">
          <span className="p-4 bg-zinc-950 rounded-2xl flex items-center justify-center transform transition-transform duration-300 hover:scale-110 hover:bg-slate-700">
            <FaHtml5 color="#E34F26" size={50} />
          </span>
          <span className="p-4 bg-zinc-950 rounded-2xl flex items-center justify-center transform transition-transform duration-300 hover:scale-110 hover:bg-slate-700">
            <FaCss3 color="#1572B6" size={50} />
          </span>
          <span className="p-4 bg-zinc-950 rounded-2xl flex items-center justify-center transform transition-transform duration-300 hover:scale-110 hover:bg-slate-700">
            <FaReact color="#61DAFB" size={50} />
          </span>
          <span className="p-4 bg-zinc-950 rounded-2xl flex items-center justify-center transform transition-transform duration-300 hover:scale-110 hover:bg-slate-700">
            <FaJs color="#F7DF1E" size={50} />
          </span>
          <span className="p-4 bg-zinc-950 rounded-2xl flex items-center justify-center transform transition-transform duration-300 hover:scale-110 hover:bg-slate-700">
            <FaDatabase color="#E34F26" size={50} />
          </span>
          <span className="p-4 bg-zinc-950 rounded-2xl flex items-center justify-center transform transition-transform duration-300 hover:scale-110 hover:bg-slate-700">
            <SiCplusplus color="#00599C" size={50} />
          </span>
        </div>

        {/* Right side - experience cards */}
        <div className="flex flex-col gap-6">
          <div className="bg-slate-950 bg-opacity-60 rounded-xl p-6 text-white shadow-md transform transition-all duration-300 hover:scale-105 hover:bg-slate-900 hover:bg-opacity-100">
            <h2 className="text-lg font-semibold">Web Development Intern</h2>
            <p className="text-sm text-gray-300">Ikaizen Technocart Pvt. Ltd, Jaipur</p>
            <ul className="list-disc list-inside text-sm mt-2 text-gray-400">
              <li>Worked as an Intern</li>
              <li>Proficient in HTML, CSS, and JavaScript</li>
              <li>Designed and developed responsive, user-friendly websites</li>
            </ul>
          </div>

          <div className="bg-slate-950 bg-opacity-60 rounded-xl p-6 text-white shadow-md transform transition-all duration-300 hover:scale-105 hover:bg-slate-900 hover:bg-opacity-100">
            <h2 className="text-lg font-semibold">Intern React Developer</h2>
            <p className="text-sm text-gray-300">Internpe, Jaipur</p>
            <ul className="list-disc list-inside text-sm mt-2 text-gray-400">
              <li>Worked as an Intern</li>
              <li>Gained hands-on experience with React</li>
              <li>Built modern, scalable web applications</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;