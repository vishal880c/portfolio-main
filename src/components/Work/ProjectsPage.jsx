import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { projects } from "../../constants";
import Reveal from "../Reveal";
import { FiArrowLeft, FiExternalLink, FiGithub } from "react-icons/fi";

const ProjectsPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen py-16 px-[7vw] lg:px-[16vw] font-sans">
      {/* Back Button */}
      <button
        onClick={() => navigate("/")}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] border border-white/10 text-gray-300 hover:text-white hover:border-purple-400/50 transition-all mb-10"
      >
        <FiArrowLeft />
        <span>Back to Home</span>
      </button>

      {/* Page Header */}
      <Reveal direction="up" className="text-center mb-14">
        <span className="text-xs uppercase tracking-[0.25em] text-purple-400 font-semibold">
          All Work
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold text-white mt-2">
          MY PROJECTS
        </h1>
        <div className="w-24 h-1 bg-gradient-to-r from-[#8245ec] to-pink-500 mx-auto mt-3 rounded-full" />
        <p className="text-gray-400 mt-4 text-base sm:text-lg max-w-2xl mx-auto">
          Explore all my featured projects with live demos and source code
          repositories.
        </p>
      </Reveal>

      {/* All 4 Projects Grid */}
      <div className="grid gap-8 grid-cols-1 md:grid-cols-2">
        {projects.map((project, idx) => (
          <Reveal key={project.id} direction="up" delay={idx * 120}>
            <div className="group glass-card rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-2 shadow-[0_10px_40px_rgba(0,0,0,0.4)] hover:shadow-[0_0_35px_rgba(130,69,236,0.28)] h-full flex flex-col">
              <div className="relative overflow-hidden p-4 pb-0">
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-56 object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-gray-400 text-sm mb-5 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="bg-purple-500/10 border border-purple-500/20 text-xs font-medium text-purple-300 rounded-full px-3 py-1"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={project.webapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 flex-1 bg-gradient-to-r from-[#8245ec] to-fuchsia-600 hover:opacity-90 text-white py-2.5 px-4 rounded-xl text-sm font-semibold transition-all shadow-[0_0_20px_rgba(130,69,236,0.35)]"
                    >
                      <span>View Live</span>
                      <FiExternalLink />
                    </a>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 flex-1 bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white py-2.5 px-4 rounded-xl text-sm font-semibold transition-all"
                      >
                        <FiGithub />
                        <span>View Code</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;
