import React, { useState } from "react";
import Reveal from "../Reveal";
import { FiAward, FiExternalLink, FiStar, FiCheckCircle } from "react-icons/fi";
import { FaTrophy, FaCertificate } from "react-icons/fa";

const items = [
  {
    id: 1,
    type: "Achievement",
    title: "500+ CodeChef Questions Solved",
    issuer: "CodeChef",
    date: "2024 – Present",
    desc: "Solved 500+ Data Structures & Algorithms and competitive programming problems, strengthening problem-solving speed and logic building.",
    badge: "Milestone",
    icon: <FaTrophy size={18} />,
    accent: "text-amber-300 bg-amber-500/15 border-amber-400/30",
    link: "https://www.codechef.com/",
  },
  {
    id: 2,
    type: "Achievement",
    title: "6+ Live Full-Stack & AI Projects",
    issuer: "Personal Portfolio",
    date: "2024 – 2026",
    desc: "Designed, built, and deployed multiple production web apps including DSA Learning Hub, 3D DSA Visualizer, Servd AI, and Salesforce Academy.",
    badge: "Builder",
    icon: <FiStar size={18} />,
    accent: "text-emerald-300 bg-emerald-500/15 border-emerald-400/30",
    link: "https://github.com/vishal880c",
  },
  {
    id: 3,
    type: "Certificate",
    title: "Full-Stack Web Development (MERN)",
    issuer: "Add Issuer Name",
    date: "2025",
    desc: "Completed hands-on training covering React.js, Node.js, Express.js, MongoDB, REST APIs, and responsive UI development.",
    badge: "Verified",
    icon: <FaCertificate size={18} />,
    accent: "text-teal-300 bg-teal-500/15 border-teal-400/30",
    link: "",
  },
  {
    id: 4,
    type: "Certificate",
    title: "Data Structures & Algorithms in Java",
    issuer: "Add Issuer Name",
    date: "2025",
    desc: "Covered core DSA concepts including arrays, linked lists, trees, graphs, dynamic programming, and time/space complexity analysis.",
    badge: "Verified",
    icon: <FiAward size={18} />,
    accent: "text-emerald-300 bg-emerald-500/15 border-emerald-400/30",
    link: "",
  },
];

const Achievements = () => {
  const [filter, setFilter] = useState("All");
  const tabs = ["All", "Achievement", "Certificate"];

  const filtered =
    filter === "All" ? items : items.filter((item) => item.type === filter);

  return (
    <section
      id="achievements"
      className="py-24 px-[6vw] lg:px-[10vw]"
    >
      {/* Editorial Section Header */}
      <Reveal
        direction="up"
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
      >
        <div>
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-emerald-400 mb-3">
            <span>05</span>
            <span className="h-px w-10 bg-emerald-400/50" />
            <span>Recognition</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
            Certificates &amp;{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-amber-400 bg-clip-text text-transparent">
              Achievements
            </span>
          </h2>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const isActive = filter === tab;
            return (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all duration-200 border ${
                  isActive
                    ? "bg-emerald-500 text-[#06080b] border-emerald-400 font-bold shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                    : "bg-white/[0.03] text-slate-400 border-white/10 hover:text-white hover:border-emerald-400/40"
                }`}
              >
                {tab === "All" ? "All" : `${tab}s`}
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Cards Grid */}
      <div
        key={filter}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-tab-fade"
      >
        {filtered.map((item) => (
          <div
            key={item.id}
            className="group glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-1.5"
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${item.accent}`}
                >
                  {item.icon}
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/[0.04] border border-white/10 font-mono text-[10px] uppercase tracking-wider text-slate-300">
                  <FiCheckCircle className="text-emerald-400" />
                  {item.type}
                </span>
              </div>

              <h3 className="font-display text-lg sm:text-xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                {item.title}
              </h3>
              <div className="flex flex-wrap items-center gap-2 mt-1.5 font-mono text-[11px] text-slate-400">
                <span className="text-amber-300">{item.issuer}</span>
                <span>•</span>
                <span>{item.date}</span>
              </div>
              <p className="text-sm text-slate-400 mt-3 leading-relaxed">
                {item.desc}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-white/[0.07] flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400/90">
                {item.badge}
              </span>
              {item.link ? (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 hover:text-emerald-300 transition-colors"
                >
                  <span>View</span>
                  <FiExternalLink size={13} />
                </a>
              ) : (
                <span className="font-mono text-[11px] text-slate-500">
                  Add link in Achievements.jsx
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
