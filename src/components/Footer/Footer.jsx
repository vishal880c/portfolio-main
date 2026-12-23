import React from "react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

const Footer = () => {
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative border-t border-white/10 bg-slate-950/70 backdrop-blur-md text-slate-300 py-10 px-[7vw] lg:px-[14vw]">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-indigo-500 to-pink-500 bg-clip-text text-transparent animate-gradient-x">
          Vishal Kumar
        </h2>

        {/* Navigation Links */}
        <nav className="flex flex-wrap justify-center gap-6 mt-4">
          {[
            { name: "Home", id: "about" },
            { name: "Skills", id: "skills" },
            { name: "Projects", id: "work" },
            { name: "Education", id: "education" },
            { name: "Contact", id: "contact" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => handleScroll(item.id)}
              className="text-sm text-slate-400 hover:text-white transition-colors duration-200"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Social Media Icons */}
        <div className="flex justify-center space-x-3 mt-6">
          {[
            {
              icon: <FaGithub size={18} />,
              link: "https://github.com/vishal880c",
              label: "GitHub",
            },
            {
              icon: <FaLinkedin size={18} />,
              link: "https://www.linkedin.com/in/vishal-kumar-948272322/",
              label: "LinkedIn",
            },
            {
              icon: <FaInstagram size={18} />,
              link: "https://www.instagram.com/",
              label: "Instagram",
            },
          ].map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              className="p-2.5 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:text-pink-400 hover:border-pink-400/50 shadow-sm transition-all duration-300 hover:-translate-y-1"
            >
              {item.icon}
            </a>
          ))}
        </div>

        <p className="text-xs text-slate-400 mt-6">
          © {new Date().getFullYear()} Vishal Kumar. Crafted with React & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
