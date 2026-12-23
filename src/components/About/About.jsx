import React from "react";
import ReactTypingEffect from "react-typing-effect";
import Tilt from "react-parallax-tilt";
import profileImage from "../../assets/vishal5.png";
import Reveal from "../Reveal";
import { FiArrowRight, FiFileText, FiMapPin, FiArrowDown } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const About = () => {
  const stats = [
    { value: "500+", label: "CodeChef Solved" },
    { value: "6+", label: "Live Projects" },
    { value: "2028", label: "B.Tech CSE" },
    { value: "MERN", label: "Full-Stack" },
  ];

  return (
    <section
      id="about"
      className="relative min-h-[calc(100vh-6rem)] flex flex-col justify-center py-10 md:py-16 px-[6vw] lg:px-[10vw]"
    >
      <div className="flex flex-col-reverse lg:flex-row justify-between items-center gap-14">
        {/* Left Column */}
        <div className="lg:w-[56%] text-center lg:text-left">
          <Reveal direction="up" delay={40}>
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 text-xs font-mono mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>AVAILABLE FOR INTERNSHIPS &amp; FULL-STACK ROLES</span>
            </div>
          </Reveal>

          <Reveal direction="up" delay={110}>
            <p className="font-mono text-xs sm:text-sm text-amber-400 tracking-[0.2em] uppercase mb-2">
              // Hello, World — I&apos;m
            </p>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05] text-white mb-4">
              Vishal{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-400 bg-clip-text text-transparent animate-gradient-x">
                Kumar.
              </span>
            </h1>
          </Reveal>

          <Reveal direction="up" delay={180}>
            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-3 mb-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 font-mono text-xs sm:text-sm text-slate-200">
                <span className="text-emerald-400">&gt;</span>
                <ReactTypingEffect
                  text={[
                    "Fullstack Developer",
                    "MERN Stack Developer",
                    "Java & DSA Problem Solver",
                  ]}
                  speed={85}
                  eraseSpeed={45}
                  typingDelay={400}
                  eraseDelay={2000}
                  cursorRenderer={(cursor) => (
                    <span className="text-amber-400">{cursor}</span>
                  )}
                />
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08] font-mono text-xs text-slate-400">
                <FiMapPin className="text-amber-400" />
                <span>Bhopal, India</span>
              </div>
            </div>
          </Reveal>

          <Reveal direction="up" delay={240}>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
              Crafting fast, animated, and scalable web applications with React,
              Node.js, and modern cloud tools. Turning ideas into clean digital
              products with strong fundamentals in DSA &amp; system design.
            </p>
          </Reveal>

          <Reveal direction="up" delay={300}>
            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-3 mb-8">
              <a
                href="#work"
                className="btn-shimmer inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-[#06080b] bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 shadow-[0_0_28px_rgba(16,185,129,0.35)] transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>Explore Projects</span>
                <FiArrowRight />
              </a>
              <a
                href="https://drive.google.com/file/d/1hM2vy2RwUAjtHyJLotI4b_fYzQ4wyiC-/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-white/[0.05] border border-white/15 hover:border-emerald-400/50 hover:bg-emerald-500/10 transition-all duration-300 hover:-translate-y-0.5"
              >
                <FiFileText className="text-emerald-400" />
                <span>Resume</span>
              </a>
              <a
                href="https://github.com/vishal880c"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-3 rounded-xl bg-white/[0.04] border border-white/10 text-slate-300 hover:text-emerald-300 hover:border-emerald-400/40 transition-all hover:-translate-y-0.5"
              >
                <FaGithub size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/vishal-kumar-948272322/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-3 rounded-xl bg-white/[0.04] border border-white/10 text-slate-300 hover:text-amber-300 hover:border-amber-400/40 transition-all hover:-translate-y-0.5"
              >
                <FaLinkedin size={18} />
              </a>
            </div>
          </Reveal>

          {/* Compact Metrics Strip */}
          <Reveal direction="up" delay={360}>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto lg:mx-0">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-card rounded-xl px-3.5 py-3 text-center lg:text-left hover:border-emerald-400/35 transition-colors"
                >
                  <div className="font-display text-xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400 mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Right Column - Animated Orbital Portrait */}
        <Reveal
          direction="scale"
          delay={150}
          className="lg:w-[42%] flex justify-center"
        >
          <div className="relative flex items-center justify-center animate-float">
            {/* Ambient Glow */}
            <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-emerald-500/25 via-teal-500/15 to-amber-500/20 blur-3xl animate-pulse-glow" />

            {/* Outer Dashed Ring */}
            <div className="absolute -inset-5 rounded-full border border-dashed border-emerald-400/30 animate-spin-slow" />
            {/* Inner Counter-Rotating Ring */}
            <div className="absolute -inset-2.5 rounded-full border border-amber-400/25 border-t-amber-400/70 border-r-transparent animate-spin-reverse" />

            <Tilt
              className="relative w-60 h-60 sm:w-72 sm:h-72 md:w-[21rem] md:h-[21rem] rounded-full p-1.5 bg-gradient-to-tr from-emerald-400 via-teal-400 to-amber-400 shadow-[0_25px_60px_rgba(0,0,0,0.65)]"
              tiltMaxAngleX={14}
              tiltMaxAngleY={14}
              perspective={1000}
              scale={1.03}
              transitionSpeed={1000}
              gyroscope={true}
            >
              <img
                src={profileImage}
                alt="Vishal Kumar"
                className="w-full h-full rounded-full object-cover bg-[#06080b]"
              />
            </Tilt>

            {/* Floating Compact Badge: React */}
            <div className="hidden sm:flex items-center gap-2 glass-card px-2.5 py-1.5 rounded-xl shadow-xl absolute -left-8 top-8 border border-emerald-400/25">
              <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-[10px] font-mono font-bold">
                &lt;/&gt;
              </div>
              <div>
                <div className="text-[11px] font-semibold text-white leading-tight">
                  React &amp; Tailwind
                </div>
                <div className="text-[9px] font-mono text-slate-400">
                  Frontend UI
                </div>
              </div>
            </div>

            {/* Floating Compact Badge: CodeChef */}
            <div className="hidden sm:flex items-center gap-2 glass-card px-2.5 py-1.5 rounded-xl shadow-xl absolute -right-6 bottom-6 border border-amber-400/25">
              <div className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center text-[10px] font-bold">
                🏆
              </div>
              <div className="text-[11px] font-semibold text-white">
                500+ CodeChef Solved
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Scroll Down Cue */}
      <a
        href="#who-am-i"
        aria-label="Scroll down"
        className="hidden md:flex items-center gap-2 mx-auto mt-10 font-mono text-[11px] tracking-[0.2em] uppercase text-slate-500 hover:text-emerald-400 transition-colors animate-scroll-bounce"
      >
        <span>Scroll</span>
        <FiArrowDown />
      </a>
    </section>
  );
};

export default About;
