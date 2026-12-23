import React from "react";
import { useNavigate } from "react-router-dom";
import { projects } from "../../constants";
import Reveal from "../Reveal";
import { FiArrowUpRight } from "react-icons/fi";

const Work = () => {
  const navigate = useNavigate();

  return (
    <section
      id="work"
      className="py-24 px-[6vw] lg:px-[10vw]"
    >
      {/* Editorial Section Header */}
      <Reveal
        direction="up"
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
      >
        <div>
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-emerald-400 mb-3">
            <span>03</span>
            <span className="h-px w-10 bg-emerald-400/50" />
            <span>Selected Work</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
            Featured{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-amber-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
        </div>

        <button
          onClick={() => navigate("/projects")}
          className="inline-flex items-center gap-2 self-start md:self-auto px-5 py-2.5 rounded-xl bg-white/[0.04] hover:bg-emerald-500/15 border border-white/10 hover:border-emerald-400/40 text-xs font-mono uppercase tracking-wider text-slate-200 hover:text-emerald-300 transition-all"
        >
          <span>View All ({projects.length})</span>
          <FiArrowUpRight size={15} />
        </button>
      </Reveal>

      {/* 4 Featured Projects on Home Page */}
      <div className="grid gap-8 grid-cols-1 md:grid-cols-2">
        {projects.slice(0, 4).map((project, idx) => (
          <Reveal key={project.id} direction="up" delay={idx * 100}>
            <div
              onClick={() => navigate("/projects")}
              className="group glass-card glass-card-hover rounded-3xl overflow-hidden cursor-pointer hover:-translate-y-2 h-full flex flex-col"
            >
              {/* Image Container */}
              <div className="relative p-4 pb-0">
                <div className="relative overflow-hidden rounded-2xl border border-white/10">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-56 object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Number Badge */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#06080b]/80 backdrop-blur-md border border-white/15 font-mono text-xs font-semibold text-emerald-300">
                    0{idx + 1}
                  </div>
                  {/* Hover Open Icon */}
                  <div className="absolute top-3 right-3 w-9 h-9 rounded-xl bg-emerald-500 text-[#06080b] flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-lg">
                    <FiArrowUpRight size={18} />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-emerald-300 transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm mb-5 line-clamp-3 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-emerald-500/10 border border-emerald-400/20 text-[11px] font-mono text-emerald-300 rounded-lg px-2.5 py-1"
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
