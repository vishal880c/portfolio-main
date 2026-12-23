import React, { useState } from "react";
import { SkillsInfo } from "../../constants";
import Reveal from "../Reveal";

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", ...SkillsInfo.map((c) => c.title)];

  const displayedSkills =
    activeCategory === "All"
      ? SkillsInfo.flatMap((c) =>
          c.skills.map((s) => ({ ...s, category: c.title }))
        )
      : (
          SkillsInfo.find((c) => c.title === activeCategory)?.skills || []
        ).map((s) => ({ ...s, category: activeCategory }));

  return (
    <section
      id="skills"
      className="py-24 px-[6vw] lg:px-[10vw]"
    >
      {/* Editorial Section Header */}
      <Reveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-emerald-400 mb-3">
            <span>02</span>
            <span className="h-px w-10 bg-emerald-400/50" />
            <span>Tech Stack</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
            Skills &amp;{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-amber-400 bg-clip-text text-transparent">
              Arsenal
            </span>
          </h2>
        </div>

        {/* Interactive Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all duration-200 border ${
                  isActive
                    ? "bg-emerald-500 text-[#06080b] border-emerald-400 font-bold shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                    : "bg-white/[0.03] text-slate-400 border-white/10 hover:text-white hover:border-emerald-400/40"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Animated Skills Grid */}
      <div
        key={activeCategory}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4 animate-tab-fade"
      >
        {displayedSkills.map((skill, idx) => (
          <div
            key={`${skill.category}-${skill.name}-${idx}`}
            className="group glass-card glass-card-hover rounded-2xl p-4 flex flex-col items-center justify-center gap-3 text-center hover:-translate-y-1.5"
          >
            <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center p-2.5 group-hover:border-emerald-400/40 group-hover:bg-emerald-500/10 transition-all">
              <img
                src={skill.logo}
                alt={`${skill.name} logo`}
                className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div>
              <div className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">
                {skill.name}
              </div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 mt-0.5">
                {skill.category}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
