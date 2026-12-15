import React from "react";
import { SkillsInfo } from "../../constants";
import Tilt from "react-parallax-tilt";
import Reveal from "../Reveal";

const Skills = () => (
  <section
    id="skills"
    className="py-24 px-[7vw] lg:px-[16vw] font-sans"
  >
    {/* Section Title */}
    <Reveal direction="up" className="text-center mb-14">
      <span className="text-xs uppercase tracking-[0.25em] text-purple-400 font-semibold">
        Tech Stack
      </span>
      <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
        SKILLS
      </h2>
      <div className="w-20 h-1 bg-gradient-to-r from-[#8245ec] to-pink-500 mx-auto mt-3 rounded-full" />
      <p className="text-gray-400 mt-4 text-base sm:text-lg max-w-2xl mx-auto">
        A collection of my technical skills and expertise honed through various
        projects and experiences
      </p>
    </Reveal>

    {/* Skill Categories */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
      {SkillsInfo.map((category, idx) => (
        <Reveal key={category.title} direction="up" delay={idx * 120}>
          <Tilt
            tiltMaxAngleX={8}
            tiltMaxAngleY={8}
            perspective={1000}
            scale={1.02}
            transitionSpeed={800}
            className="h-full"
          >
            <div className="glass-card h-full rounded-2xl p-6 sm:p-8 hover:border-purple-500/40 transition-all duration-300 shadow-[0_10px_40px_rgba(0,0,0,0.4)] hover:shadow-[0_0_30px_rgba(130,69,236,0.2)]">
              <h3 className="text-xl sm:text-2xl font-semibold text-white mb-6 text-center bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                {category.title}
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group flex items-center justify-center gap-2 bg-white/[0.03] border border-white/10 rounded-xl py-2.5 px-3 hover:border-purple-400/60 hover:bg-purple-500/10 transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <img
                      src={skill.logo}
                      alt={`${skill.name} logo`}
                      className="w-6 h-6 sm:w-7 sm:h-7 object-contain group-hover:scale-110 transition-transform duration-300"
                    />
                    <span className="text-xs sm:text-sm text-gray-300 group-hover:text-white transition-colors truncate">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Tilt>
        </Reveal>
      ))}
    </div>
  </section>
);

export default Skills;
