import React from "react";
import { education } from "../../constants";
import Reveal from "../Reveal";

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 px-[6vw] lg:px-[10vw]"
    >
      {/* Editorial Section Header */}
      <Reveal direction="up" className="mb-14">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-emerald-400 mb-3">
          <span>04</span>
          <span className="h-px w-10 bg-emerald-400/50" />
          <span>Academic Journey</span>
        </div>
        <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
          Education &amp;{" "}
          <span className="bg-gradient-to-r from-emerald-400 to-amber-400 bg-clip-text text-transparent">
            Foundations
          </span>
        </h2>
      </Reveal>

      {/* Clean Timeline */}
      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute sm:left-1/2 left-4 transform sm:-translate-x-1/2 w-[2px] bg-gradient-to-b from-emerald-400 via-teal-400/60 to-amber-400/30 h-full" />

        {education.map((edu, index) => (
          <div
            key={edu.id}
            className={`relative flex flex-col sm:flex-row items-center mb-14 last:mb-0 ${
              index % 2 === 0 ? "sm:justify-start" : "sm:justify-end"
            }`}
          >
            {/* Node */}
            <div className="absolute sm:left-1/2 left-4 transform -translate-x-1/2 bg-[#06080b] border-2 border-emerald-400 w-11 h-11 sm:w-14 sm:h-14 rounded-full flex justify-center items-center z-10 p-0.5 shadow-[0_0_24px_rgba(16,185,129,0.45)]">
              <img
                src={edu.img}
                alt={edu.school}
                className="w-full h-full object-cover rounded-full"
              />
            </div>

            {/* Card */}
            <Reveal
              direction={index % 2 === 0 ? "right" : "left"}
              delay={index * 110}
              className="w-[calc(100%-3rem)] sm:w-[calc(50%-3rem)] ml-12 sm:ml-0"
            >
              <div className="glass-card glass-card-hover p-6 rounded-2xl hover:-translate-y-1">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-white rounded-xl overflow-hidden shrink-0 p-1">
                    <img
                      src={edu.img}
                      alt={edu.school}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold text-white leading-snug">
                      {edu.degree}
                    </h3>
                    <h4 className="text-sm text-emerald-400 font-medium mt-0.5">
                      {edu.school}
                    </h4>
                    <p className="font-mono text-[11px] text-slate-400 mt-1">
                      {edu.date}
                    </p>
                  </div>
                </div>

                <div className="mt-4 inline-block px-3 py-1 rounded-lg bg-amber-500/10 border border-amber-400/25 font-mono text-xs font-semibold text-amber-300">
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
