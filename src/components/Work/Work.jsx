import React from "react";
import { useNavigate } from "react-router-dom";
import { projects } from "../../constants";
import Reveal from "../Reveal";
import { FiArrowRight } from "react-icons/fi";

const Work = () => {
  const navigate = useNavigate();

  return (
    <section
      id="work"
      className="py-24 px-[7vw] lg:px-[16vw] font-sans relative"
    >
      {/* Section Title */}
      <Reveal direction="up" className="text-center mb-14">
        <span className="text-xs uppercase tracking-[0.25em] text-purple-400 font-semibold">
          Portfolio
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
          PROJECTS
        </h2>
        <div className="w-20 h-1 bg-gradient-to-r from-[#8245ec] to-pink-500 mx-auto mt-3 rounded-full" />
        <p className="text-gray-400 mt-4 text-base sm:text-lg max-w-2xl mx-auto">
          A showcase of the projects I have worked on. Click any project to view
          all details on the Projects page.
        </p>
      </Reveal>

      {/* Projects Grid */}
      <div className="grid gap-8 grid-cols-1 md:grid-cols-2">
        {projects.slice(0, 4).map((project, idx) => (
          <Reveal key={project.id} direction="up" delay={idx * 140}>
            <div
              onClick={() => navigate("/projects")}
              className="group glass-card rounded-2xl overflow-hidden cursor-pointer hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-2 shadow-[0_10px_40px_rgba(0,0,0,0.4)] hover:shadow-[0_0_35px_rgba(130,69,236,0.28)] h-full flex flex-col"
            >
              <div className="relative overflow-hidden p-4 pb-0">
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-52 object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-purple-300 transition-colors">
                      {project.title}
                    </h3>
                    <FiArrowRight className="text-gray-400 group-hover:text-purple-400 group-hover:translate-x-1 transition-all shrink-0" />
                  </div>
                  <p className="text-gray-400 text-sm mb-5 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-purple-500/10 border border-purple-500/20 text-xs font-medium text-purple-300 rounded-full px-3 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Work;
