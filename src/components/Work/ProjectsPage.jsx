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
    <div className="min-h-screen py-14 px-[6vw] lg:px-[12vw] font-sans">
      {/* Back Button */}
      <button
        onClick={() => navigate("/")}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-white/15 text-slate-300 hover:text-white hover:border-indigo-400/50 shadow-sm transition-all mb-10"
      >
        <FiArrowLeft />
        <span className="text-sm font-medium">Back to Home</span>
      </button>

      {/* Page Header */}
      <Reveal direction="up" className="text-center mb-14">
        <span className="text-xs uppercase tracking-[0.25em] text-pink-400 font-semibold">
          All Work
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold text-white mt-2">
          MY PROJECTS
        </h1>
        <div className="w-24 h-1 bg-gradient-to-r from-sky-400 to-pink-400 mx-auto mt-3 rounded-full" />
        <p className="text-slate-400 mt-4 text-base sm:text-lg max-w-2xl mx-auto">
          Explore all my featured projects with live demos and source code
          repositories.
        </p>
      </Reveal>

      {/* All Projects Grid */}
      <div className="grid gap-8 grid-cols-1 md:grid-cols-2">
        {projects.map((project, idx) => (
          <Reveal key={project.id} direction="up" delay={idx * 100}>
            <div className="group glass-card rounded-2xl overflow-hidden hover:border-indigo-400/50 transition-all duration-300 hover:-translate-y-2 shadow-[0_10px_35px_rgba(0,0,0,0.35)] hover:shadow-[0_18px_45px_rgba(99,102,241,0.2)] h-full flex flex-col">
              <div className="relative overflow-hidden p-4 pb-0">
                <div className="overflow-hidden rounded-xl border border-white/10">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-56 object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-sky-300 transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-slate-400 text-sm mb-5 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="bg-sky-500/10 border border-sky-400/25 text-xs font-medium text-sky-300 rounded-full px-3 py-1"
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
                      className="inline-flex items-center justify-center gap-2 flex-1 bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white py-2.5 px-4 rounded-xl text-sm font-semibold transition-all shadow-[0_6px_18px_rgba(244,114,182,0.3)]"
                    >
                      <span>View Live</span>
                      <FiExternalLink />
                    </a>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 flex-1 bg-white/5 hover:bg-white/10 border border-white/15 text-white py-2.5 px-4 rounded-xl text-sm font-semibold transition-all"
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
