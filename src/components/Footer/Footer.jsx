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
    <footer className="relative border-t border-white/10 bg-[#05050a]/80 backdrop-blur-md text-white py-10 px-[7vw] lg:px-[16vw]">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-[#8245ec] via-fuchsia-400 to-pink-400 bg-clip-text text-transparent animate-gradient-x">
          Vishal Kumar
        </h2>

        {/* Navigation Links */}
        <nav className="flex flex-wrap justify-center gap-6 mt-5">
          {[
            { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            { name: "Projects", id: "work" },
            { name: "Education", id: "education" },
            { name: "Contact", id: "contact" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => handleScroll(item.id)}
              className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* Social Media Icons */}
        <div className="flex justify-center space-x-4 mt-6">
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
              className="p-2.5 rounded-full bg-white/[0.04] border border-white/10 text-gray-300 hover:text-white hover:border-[#8245ec] hover:bg-[#8245ec]/20 transition-all duration-300 hover:-translate-y-1"
            >
              {item.icon}
            </a>
          ))}
        </div>

        <p className="text-xs text-gray-500 mt-7">
          © {new Date().getFullYear()} Vishal Kumar. Crafted with React & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
