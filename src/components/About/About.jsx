import React from "react";
import ReactTypingEffect from "react-typing-effect";
import Tilt from "react-parallax-tilt";
import profileImage from "../../assets/vishal5.png";
import Reveal from "../Reveal";
import { FiArrowRight, FiFileText, FiMapPin, FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedin, FaCode } from "react-icons/fa";

const About = () => {
  return (
    <section
      id="about"
      className="py-10 md:py-16 px-[6vw] lg:px-[12vw] font-sans"
    >
      <div className="flex flex-col-reverse lg:flex-row justify-between items-center gap-12">
        {/* Left Side */}
        <div className="lg:w-[54%] text-center lg:text-left">
          <Reveal direction="up" delay={50}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-400/30 text-pink-300 text-xs font-medium shadow-sm mb-6">
              <span>✨ B.Tech CSE &apos;28 • React &amp; Full-Stack Developer</span>
            </div>
          </Reveal>

          <Reveal direction="up" delay={120}>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-slate-200 mb-1">
              Hello, I&apos;m
            </h1>
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-extrabold bg-gradient-to-r from-sky-400 via-indigo-400 to-pink-400 bg-clip-text text-transparent animate-gradient-x mb-5 leading-tight">
              Vishal.
            </h2>
          </Reveal>

          <Reveal direction="up" delay={180}>
            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-3 mb-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-300 text-sm font-semibold shadow-sm">
                <FaCode className="text-sky-400" />
                <ReactTypingEffect
                  text={[
                    "Fullstack Developer",
                    "MERN Stack Developer",
                    "Aspiring Software Engineer",
                  ]}
                  speed={90}
                  eraseSpeed={50}
                  typingDelay={500}
                  eraseDelay={2000}
                />
              </div>

              <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs sm:text-sm font-medium shadow-sm">
                <FiMapPin className="text-pink-400" />
                <span>Bhopal, Madhya Pradesh</span>
              </div>
            </div>
          </Reveal>

          <Reveal direction="up" delay={240}>
            <p className="text-sm sm:text-base text-slate-400 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
              I am a full-stack developer with over 1 year of experience in
              building scalable web applications. Skilled in both front-end and
              back-end development, I specialize in the MERN stack and modern
              technologies to create seamless user experiences and efficient
              solutions.
            </p>
          </Reveal>

          <Reveal direction="up" delay={300}>
            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-3 mb-6">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 shadow-[0_8px_20px_rgba(244,114,182,0.35)] transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>View My Projects</span>
                <FiArrowRight />
              </a>
              <a
                href="https://drive.google.com/file/d/1hM2vy2RwUAjtHyJLotI4b_fYzQ4wyiC-/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-sky-200 bg-sky-500/10 border border-sky-400/30 hover:bg-sky-500/20 transition-all duration-300 hover:-translate-y-0.5 shadow-sm"
              >
                <FiFileText className="text-sky-400" />
                <span>Resume</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-slate-200 bg-white/5 border border-white/15 hover:border-indigo-400/50 transition-all duration-300 hover:-translate-y-0.5 shadow-sm"
              >
                <span>Let&apos;s Talk</span>
              </a>
            </div>
          </Reveal>

          <Reveal direction="up" delay={360}>
            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-2.5">
              <a
                href="https://github.com/vishal880c"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-slate-300 hover:border-white/30 shadow-sm transition-all hover:-translate-y-0.5"
              >
                <FaGithub />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/vishal-kumar-948272322/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-slate-300 hover:border-sky-400/50 shadow-sm transition-all hover:-translate-y-0.5"
              >
                <FaLinkedin className="text-sky-400" />
                <span>LinkedIn</span>
              </a>
              <a
                href="#contact"
                className="p-2 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:border-pink-400/50 shadow-sm transition-all hover:-translate-y-0.5"
                aria-label="Email"
              >
                <FiMail size={15} />
              </a>
            </div>
          </Reveal>
        </div>

        {/* Right Side - Pastel Profile Frame with Floating Badges */}
        <Reveal
          direction="scale"
          delay={150}
          className="lg:w-[44%] flex justify-center"
        >
          <div className="relative flex items-center justify-center animate-float">
            {/* Soft Pastel Shapes Behind */}
            <div className="absolute -left-6 -top-4 w-64 h-72 sm:w-80 sm:h-96 rounded-full bg-pink-500/20 blur-2xl" />
            <div className="absolute -right-6 -bottom-4 w-64 h-72 sm:w-80 sm:h-96 rounded-full bg-sky-500/20 blur-2xl" />

            <Tilt
              className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-[22rem] md:h-[22rem] rounded-full p-1.5 bg-gradient-to-tr from-sky-400 via-indigo-400 to-pink-400 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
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
                className="w-full h-full rounded-full object-cover"
              />
            </Tilt>

            {/* Floating Badge 1 */}
            <div className="hidden sm:flex items-center gap-2 glass-card px-2.5 py-1.5 rounded-xl shadow-md absolute -left-6 top-8">
              <div className="w-6 h-6 rounded-lg bg-sky-500/20 text-sky-300 flex items-center justify-center text-[10px] font-bold">
                &lt;/&gt;
              </div>
              <div>
                <div className="text-[11px] font-semibold text-white leading-tight">
                  React.js &amp; Tailwind
                </div>
                <div className="text-[9px] text-slate-400">
                  Frontend Specialty
                </div>
              </div>
            </div>

            {/* Floating Badge 2 (CodeChef) */}
            <div className="hidden sm:flex items-center gap-2 glass-card px-2.5 py-1.5 rounded-xl shadow-md absolute -left-6 bottom-3">
              <div className="w-6 h-6 rounded-lg bg-rose-500/20 text-rose-300 flex items-center justify-center text-[10px] font-bold">
                🏆
              </div>
              <div className="text-[11px] font-semibold text-white">
                500+ CodeChef Questions Solved
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default About;
