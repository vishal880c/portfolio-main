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
    <div className="min-h-screen py-14 px-[6vw] lg:px-[10vw]">
      {/* Back Button */}
      <button
        onClick={() => navigate("/")}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-slate-300 hover:text-emerald-300 hover:border-emerald-400/40 transition-all mb-10 text-xs font-mono uppercase tracking-wider"
      >
        <FiArrowLeft />
        <span>Back to Home</span>
      </button>

      {/* Page Header */}
      <Reveal direction="up" className="mb-14">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-emerald-400 mb-3">
          <span>Archive</span>
          <span className="h-px w-10 bg-emerald-400/50" />
          <span>{projects.length} Projects</span>
        </div>
        <h1 className="font-display text-4xl sm:text-6xl font-bold text-white">
          All{" "}
          <span className="bg-gradient-to-r from-emerald-400 to-amber-400 bg-clip-text text-transparent">
            Projects
          </span>
        </h1>
        <p className="text-slate-400 mt-4 text-base sm:text-lg max-w-2xl">
          Every featured build with live previews and direct GitHub source code
          repositories.
        </p>
      </Reveal>

      {/* All Projects Grid */}
      <div className="grid gap-8 grid-cols-1 md:grid-cols-2">
        {projects.map((project, idx) => (
          <Reveal key={project.id} direction="up" delay={idx * 90}>
            <div className="group glass-card glass-card-hover rounded-3xl overflow-hidden hover:-translate-y-2 h-full flex flex-col">
              <div className="relative p-4 pb-0">
                <div className="relative overflow-hidden rounded-2xl border border-white/10">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-56 object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#06080b]/80 backdrop-blur-md border border-white/15 font-mono text-xs font-semibold text-emerald-300">
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">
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
                        className="bg-emerald-500/10 border border-emerald-400/20 text-[11px] font-mono text-emerald-300 rounded-lg px-2.5 py-1"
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
                      className="btn-shimmer inline-flex items-center justify-center gap-2 flex-1 bg-emerald-500 hover:bg-emerald-400 text-[#06080b] py-2.5 px-4 rounded-xl text-sm font-bold transition-all shadow-[0_0_20px_rgba(16,185,129,0.28)]"
                    >
                      <span>View Live</span>
                      <FiExternalLink />
                    </a>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 flex-1 bg-white/[0.04] hover:bg-white/[0.09] border border-white/15 hover:border-amber-400/40 text-white py-2.5 px-4 rounded-xl text-sm font-semibold transition-all"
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
