import React from "react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { FiArrowUp } from "react-icons/fi";

const Footer = () => {
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#05070a]/90 backdrop-blur-md pt-14 pb-8 px-[6vw] lg:px-[10vw] overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pb-10 border-b border-white/[0.06]">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-display font-bold text-white">
              Vishal <span className="text-emerald-400">Kumar</span>
            </h2>
            <p className="text-xs font-mono text-slate-400 mt-1">
              Building scalable web experiences • Bhopal, India
            </p>
          </div>

          <nav className="flex flex-wrap justify-center gap-6">
            {[
              { name: "Home", id: "about" },
              { name: "About", id: "who-am-i" },
              { name: "Skills", id: "skills" },
              { name: "Projects", id: "work" },
              { name: "Education", id: "education" },
              { name: "Awards", id: "achievements" },
              { name: "Contact", id: "contact" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => handleScroll(item.id)}
                className="text-xs font-mono uppercase tracking-wider text-slate-400 hover:text-emerald-400 transition-colors"
              >
                {item.name}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {[
              {
                icon: <FaGithub size={16} />,
                link: "https://github.com/vishal880c",
                label: "GitHub",
              },
              {
                icon: <FaLinkedin size={16} />,
                link: "https://www.linkedin.com/in/vishal-kumar-948272322/",
                label: "LinkedIn",
              },
              {
                icon: <FaInstagram size={16} />,
                link: "https://www.instagram.com/",
                label: "Instagram",
              },
            ].map((item, idx) => (
              <a
                key={idx}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-slate-300 hover:text-emerald-300 hover:border-emerald-400/40 transition-all hover:-translate-y-0.5"
              >
                {item.icon}
              </a>
            ))}
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 hover:bg-emerald-500 hover:text-[#06080b] transition-all hover:-translate-y-0.5"
            >
              <FiArrowUp size={16} />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs font-mono text-slate-500">
          <span>© {new Date().getFullYear()} Vishal Kumar. All rights reserved.</span>
          <span>Designed &amp; built with React + Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
