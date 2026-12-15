import React from 'react';
import ReactTypingEffect from 'react-typing-effect';
import Tilt from 'react-parallax-tilt';
import profileImage from '../../assets/vishal5.png';
import Reveal from '../Reveal';

const About = () => {
  return (
    <section
      id="about"
      className="py-12 md:py-20 px-[7vw] lg:px-[16vw] font-sans mt-8 md:mt-16"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-12">
        {/* Left Side */}
        <div className="md:w-1/2 text-center md:text-left">
          <Reveal direction="up" delay={50}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Available for opportunities</span>
            </div>
          </Reveal>

          <Reveal direction="up" delay={120}>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
              Hi, I am
            </h1>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-white via-purple-200 to-[#8245ec] bg-clip-text text-transparent animate-gradient-x mb-4 leading-tight">
              Vishal Kumar
            </h2>
          </Reveal>

          <Reveal direction="up" delay={200}>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-purple-400 leading-tight">
              <span className="text-gray-200">I am a </span>
              <ReactTypingEffect
                text={[
                  'Fullstack Developer',
                  'MERN Stack Developer',
                  'Coder',
                ]}
                speed={100}
                eraseSpeed={50}
                typingDelay={500}
                eraseDelay={2000}
                cursorRenderer={(cursor) => (
                  <span className="text-fuchsia-400">{cursor}</span>
                )}
              />
            </h3>
          </Reveal>

          <Reveal direction="up" delay={280}>
            <p className="text-base sm:text-lg text-gray-400 mb-9 mt-6 leading-relaxed">
              I am a full-stack developer with over 1 years of experience in
              building scalable web applications. Skilled in both front-end and
              back-end development, I specialize in the MERN stack and other
              modern technologies to create seamless user experiences and
              efficient solutions.
            </p>
          </Reveal>

          <Reveal direction="up" delay={360}>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <a
                href="https://drive.google.com/file/d/1hM2vy2RwUAjtHyJLotI4b_fYzQ4wyiC-/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm sm:text-base font-bold text-white overflow-hidden bg-gradient-to-r from-[#8245ec] via-fuchsia-600 to-pink-600 animate-gradient-x shadow-[0_0_25px_rgba(130,69,236,0.5)] hover:shadow-[0_0_40px_rgba(130,69,236,0.8)] transition-all duration-300 hover:-translate-y-1"
              >
                <span>DOWNLOAD CV</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm sm:text-base font-semibold text-gray-200 border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] hover:border-purple-400/50 transition-all duration-300 hover:-translate-y-1"
              >
                Let&apos;s Talk
              </a>
            </div>
          </Reveal>
        </div>

        {/* Right Side - Animated Profile Frame */}
        <Reveal direction="scale" delay={150} className="md:w-1/2 flex justify-center md:justify-end">
          <div className="relative flex items-center justify-center animate-float">
            {/* Glowing Aura */}
            <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-[#8245ec] via-fuchsia-500 to-cyan-500 opacity-35 blur-2xl animate-pulse-glow" />
            {/* Rotating Dashed Orbital Ring */}
            <div className="absolute -inset-3 rounded-full border border-dashed border-purple-400/40 animate-spin-slow" />

            <Tilt
              className="relative w-56 h-56 sm:w-72 sm:h-72 md:w-[25rem] md:h-[25rem] rounded-full p-1.5 bg-gradient-to-tr from-[#8245ec] via-fuchsia-500 to-indigo-500 shadow-2xl"
              tiltMaxAngleX={18}
              tiltMaxAngleY={18}
              perspective={1000}
              scale={1.04}
              transitionSpeed={1000}
              gyroscope={true}
            >
              <img
                src={profileImage}
                alt="Vishal Kumar"
                className="w-full h-full rounded-full object-cover bg-[#05050a]"
              />
            </Tilt>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default About;
