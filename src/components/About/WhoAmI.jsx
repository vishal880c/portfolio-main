import React from "react";
import Reveal from "../Reveal";
import { FiBriefcase, FiCode, FiAward } from "react-icons/fi";
import { FaGraduationCap } from "react-icons/fa";

const WhoAmI = () => {
  return (
    <section
      id="who-am-i"
      className="py-20 px-[6vw] lg:px-[12vw] font-sans"
    >
      {/* Section Header */}
      <Reveal direction="up" className="text-center mb-14">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-white">
          Who am{" "}
          <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-pink-400 bg-clip-text text-transparent">
            I?
          </span>
        </h2>
        <p className="text-slate-400 mt-3 text-sm sm:text-base max-w-xl mx-auto">
          A curious developer turning ideas into responsive, full-stack web
          experiences.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Bio + 2 Education Mini-Cards */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <Reveal direction="up" delay={100}>
            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>
                I&apos;m{" "}
                <span className="font-semibold text-pink-400">
                  Vishal Kumar
                </span>
                , a{" "}
                <span className="font-semibold text-white">
                  Computer Science Engineering undergraduate (Class of 2028)
                </span>{" "}
                and Full-Stack Developer specializing in React.js, JavaScript
                (ES6+), HTML5, and CSS3, with foundational proficiency in SQL,
                Java, and Python.
              </p>
              <p>
                Seeking a Software Development / Full-Stack Internship or Junior
                Developer role to build scalable web applications and grow as a
                full-stack engineer. I enjoy building clean UI systems with
                Tailwind CSS, Context API, and React while expanding into
                Node.js, Express.js, and MongoDB.
              </p>
            </div>
          </Reveal>

          {/* 2 Education Mini-Cards */}
          <Reveal direction="up" delay={200}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="glass-card rounded-2xl p-5 shadow-[0_8px_30px_rgba(0,0,0,0.3)] hover:border-sky-400/40 transition-all">
                <div className="w-9 h-9 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center mb-3">
                  <FaGraduationCap size={18} />
                </div>
                <div className="text-xs text-slate-400 font-medium">
                  2024 – 2028
                </div>
                <h4 className="text-sm font-bold text-white mt-1">
                  B.Tech in Computer Science Engineering
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Technocrats Institute Of Technology, Bhopal
                </p>
                <div className="flex items-center justify-between text-[11px] mt-3 pt-2 border-t border-white/10">
                  <span className="text-pink-400 font-semibold">
                    Class of 2028
                  </span>
                  <span className="text-slate-400">DSA, OOP, OS, DBMS</span>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-5 shadow-[0_8px_30px_rgba(0,0,0,0.3)] hover:border-pink-400/40 transition-all">
                <div className="w-9 h-9 rounded-xl bg-pink-500/20 text-pink-400 flex items-center justify-center mb-3">
                  <FiCode size={18} />
                </div>
                <div className="text-xs text-slate-400 font-medium">2024</div>
                <h4 className="text-sm font-bold text-white mt-1">
                  Higher Secondary (12th)
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  CD Fort Public School, Begusarai
                </p>
                <div className="flex items-center justify-between text-[11px] mt-3 pt-2 border-t border-white/10">
                  <span className="text-pink-400 font-semibold">CBSE</span>
                  <span className="text-slate-400">PCM</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right Column: My Developer Journey Card */}
        <Reveal direction="up" delay={180} className="lg:col-span-5">
          <div className="relative glass-card rounded-3xl p-6 sm:p-8 shadow-[0_12px_40px_rgba(0,0,0,0.4)] overflow-hidden">
            {/* Soft corner aurora accent */}
            <div className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full bg-sky-500/15 blur-2xl" />

            <div className="relative flex items-center justify-between mb-5">
              <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center">
                <FiBriefcase size={18} />
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 text-xs font-semibold">
                <FiAward />
                <span>500+ CodeChef</span>
              </div>
            </div>

            <h3 className="text-xl font-bold text-white mb-2">
              My Developer Journey
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
              From mastering responsive frontend interfaces to shipping
              full-stack MERN applications with AI insights and practicing DSA
              daily.
            </p>

            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-400 mt-1.5 shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-white">
                    Frontend Engineering Specialty
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    React.js • JavaScript (ES6+) • Tailwind CSS • Context API
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-pink-400 mt-1.5 shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-white">
                    Expanding into Full-Stack Backend
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Node.js • Express.js • MongoDB • REST APIs • SQL
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-white">
                    DSA &amp; Core CS Foundations
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Java DSA (500+ CodeChef) • Python • OOP • OS • DBMS
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default WhoAmI;
