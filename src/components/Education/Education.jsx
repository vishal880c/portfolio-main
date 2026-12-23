import React from "react";
import { education } from "../../constants";
import Reveal from "../Reveal";

const Education = () => {
  return (
    <section
      id="education"
      className="py-20 px-[6vw] lg:px-[12vw] font-sans"
    >
      {/* Section Title */}
      <Reveal direction="up" className="text-center mb-14">
        <span className="text-xs uppercase tracking-[0.25em] text-indigo-400 font-semibold">
          Academic Journey
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
          EDUCATION
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-sky-400 to-pink-400 mx-auto mt-3 rounded-full" />
        <p className="text-slate-400 mt-4 text-base sm:text-lg max-w-2xl mx-auto">
          My education has been a journey of learning and development. Here are
          the details of my academic background
        </p>
      </Reveal>

      {/* Education Timeline */}
      <div className="relative">
        {/* Vertical pastel line */}
        <div className="absolute sm:left-1/2 left-4 transform sm:-translate-x-1/2 w-0.5 bg-gradient-to-b from-sky-400 via-pink-400 to-transparent h-full" />

        {/* Education Entries */}
        {education.map((edu, index) => (
          <div
            key={edu.id}
            className={`relative flex flex-col sm:flex-row items-center mb-14 ${
              index % 2 === 0 ? "sm:justify-start" : "sm:justify-end"
            }`}
          >
            {/* Timeline Circle */}
            <div className="absolute sm:left-1/2 left-4 transform -translate-x-1/2 bg-white border-4 border-pink-400 w-11 h-11 sm:w-14 sm:h-14 rounded-full flex justify-center items-center z-10 shadow-md">
              <img
                src={edu.img}
                alt={edu.school}
                className="w-full h-full object-cover rounded-full"
              />
            </div>

            {/* Content Section */}
            <Reveal
              direction={index % 2 === 0 ? "right" : "left"}
              delay={index * 120}
              className="w-[calc(100%-3rem)] sm:w-[calc(50%-3rem)] ml-12 sm:ml-0"
            >
              <div className="glass-card p-6 sm:p-7 rounded-2xl hover:border-indigo-400/50 transition-all duration-300 hover:-translate-y-1 shadow-[0_10px_35px_rgba(0,0,0,0.35)]">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-14 sm:w-20 sm:h-16 bg-white rounded-xl overflow-hidden shrink-0 p-1">
                    <img
                      src={edu.img}
                      alt={edu.school}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>

                  <div className="flex flex-col justify-between">
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {edu.degree}
                    </h3>
                    <h4 className="text-sm text-sky-400 font-medium">
                      {edu.school}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1">{edu.date}</p>
                  </div>
                </div>

                <div className="mt-4 inline-block px-3 py-1 rounded-full bg-pink-500/10 border border-pink-400/30 text-xs font-semibold text-pink-300">
                  Grade: {edu.grade}
                </div>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                  {edu.desc}
                </p>
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
