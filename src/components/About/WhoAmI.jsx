import React, { useState } from "react";
import Reveal from "../Reveal";
import { FiTerminal, FiCopy, FiCheck, FiCode, FiAward, FiCpu } from "react-icons/fi";

const WhoAmI = () => {
  const [activeTab, setActiveTab] = useState("profile.js");
  const [copied, setCopied] = useState(false);

  const tabs = {
    "profile.js": [
      { key: "name", val: '"Vishal Kumar"' },
      { key: "degree", val: '"B.Tech CSE (Class of 2028)"' },
      { key: "college", val: '"Technocrats Institute of Technology, Bhopal"' },
      { key: "role", val: '"Full-Stack MERN Developer"' },
      { key: "problemSolving", val: '"500+ Questions Solved on CodeChef"' },
      { key: "status", val: '["SDE Internships", "Full-Stack Roles"]' },
    ],
    "stack.json": [
      { key: '"frontend"', val: '["React.js", "Next.js", "Tailwind CSS"]' },
      { key: '"backend"', val: '["Node.js", "Express.js", "REST APIs"]' },
      { key: '"database"', val: '["MongoDB", "MySQL", "PostgreSQL"]' },
      { key: '"languages"', val: '["Java", "Python", "JavaScript"]' },
    ],
    "journey.md": [
      { key: "01", val: "Designing clean, animated React interfaces" },
      { key: "02", val: "Shipping full-stack apps with AI integrations" },
      { key: "03", val: "Practicing Java & DSA daily (500+ CodeChef)" },
    ],
  };

  const handleCopy = () => {
    const text = tabs[activeTab].map((r) => `${r.key}: ${r.val}`).join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="who-am-i"
      className="py-24 px-[6vw] lg:px-[10vw]"
    >
      {/* Editorial Section Header */}
      <Reveal direction="up" className="mb-12">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-emerald-400 mb-3">
          <span>01</span>
          <span className="h-px w-10 bg-emerald-400/50" />
          <span>About Me</span>
        </div>
        <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
          Who am{" "}
          <span className="bg-gradient-to-r from-emerald-400 to-amber-400 bg-clip-text text-transparent">
            I?
          </span>
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Interactive Code Terminal */}
        <Reveal direction="up" delay={80} className="lg:col-span-7">
          <div className="h-full rounded-2xl overflow-hidden border border-white/10 bg-[#0a0f16]/95 shadow-[0_24px_60px_rgba(0,0,0,0.55)] flex flex-col">
            {/* Window Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#0f1620] border-b border-white/[0.08]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/90" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
                <span className="ml-3 text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
                  <FiTerminal className="text-emerald-400" />
                  vishal.dev — ~/about
                </span>
              </div>

              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.05] hover:bg-emerald-500/15 border border-white/[0.08] text-[11px] font-mono text-slate-300 transition-colors"
              >
                {copied ? (
                  <>
                    <FiCheck className="text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <FiCopy />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* File Tabs */}
            <div className="flex border-b border-white/[0.07] bg-[#070b11] px-2 pt-2 gap-1 overflow-x-auto">
              {Object.keys(tabs).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 text-xs font-mono rounded-t-lg transition-all ${
                    activeTab === tab
                      ? "bg-[#0a0f16] text-emerald-300 border-t-2 border-emerald-400 font-semibold"
                      : "text-slate-500 hover:text-slate-300"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Syntax-Highlighted Rows */}
            <div
              key={activeTab}
              className="p-6 font-mono text-xs sm:text-sm space-y-2.5 flex-1 animate-tab-fade"
            >
              <div className="text-slate-500">
                {activeTab === "profile.js"
                  ? "const vishal = {"
                  : activeTab === "stack.json"
                  ? "{"
                  : "// highlights"}
              </div>
              {tabs[activeTab].map((row, idx) => (
                <div key={idx} className="flex flex-wrap gap-x-2 pl-4">
                  <span className="text-slate-600 select-none w-5 text-right mr-2">
                    {idx + 2}
                  </span>
                  <span className="text-emerald-400">{row.key}:</span>
                  <span className="text-amber-300 break-words">{row.val},</span>
                </div>
              ))}
              <div className="text-slate-500">
                {activeTab === "journey.md" ? "// keep building." : "};"}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right: 3 Compact Highlight Cards */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          {[
            {
              icon: <FiCode size={18} />,
              color: "text-emerald-400 bg-emerald-500/15 border-emerald-400/25",
              title: "UI Engineering",
              text: "Responsive, animated, and accessible React + Tailwind interfaces with crisp attention to detail.",
            },
            {
              icon: <FiCpu size={18} />,
              color: "text-teal-300 bg-teal-500/15 border-teal-400/25",
              title: "Full-Stack Architecture",
              text: "Building REST APIs, auth flows, and AI-powered features across Node, Express, and MongoDB.",
            },
            {
              icon: <FiAward size={18} />,
              color: "text-amber-300 bg-amber-500/15 border-amber-400/25",
              title: "500+ CodeChef Solved",
              text: "Consistent problem solver strengthening Data Structures & Algorithms in Java and Python.",
            },
          ].map((card, idx) => (
            <Reveal key={card.title} direction="left" delay={120 + idx * 90}>
              <div className="glass-card glass-card-hover rounded-2xl p-5 flex items-start gap-4 h-full">
                <div
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${card.color}`}
                >
                  {card.icon}
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    {card.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
                    {card.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoAmI;
