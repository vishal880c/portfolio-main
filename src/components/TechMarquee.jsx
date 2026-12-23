import React from "react";

const items = [
  "REACT.JS",
  "NEXT.JS",
  "NODE.JS",
  "EXPRESS.JS",
  "MONGODB",
  "TAILWIND CSS",
  "JAVA & DSA",
  "PYTHON",
  "TYPESCRIPT",
  "REST APIS",
  "SALESFORCE",
  "GIT & GITHUB",
];

const TechMarquee = () => {
  return (
    <div className="relative py-6 border-y border-white/[0.07] bg-white/[0.015] overflow-hidden select-none">
      {/* Side Fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#06080b] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#06080b] to-transparent z-10" />

      <div className="animate-marquee items-center">
        {[...items, ...items].map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-6 px-6 text-xs sm:text-sm font-mono tracking-[0.22em] text-slate-400 hover:text-emerald-300 transition-colors whitespace-nowrap"
          >
            <span>{item}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/60" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechMarquee;
