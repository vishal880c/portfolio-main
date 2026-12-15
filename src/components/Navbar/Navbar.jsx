import React, { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 30);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress((scrollTop / docHeight) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMenuItemClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsOpen(false);
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const menuItems = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "work", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 px-[7vw] lg:px-[16vw] ${
        isScrolled
          ? "bg-[#05050a]/75 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.4)] py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      {/* Top Scroll Progress Bar */}
      <div
        className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-[#8245ec] via-fuchsia-500 to-pink-500 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="text-white flex justify-between items-center">
        {/* Logo */}
        <button
          onClick={() => handleMenuItemClick("about")}
          className="text-lg font-bold tracking-tight cursor-pointer group flex items-center gap-0.5"
        >
          <span className="text-[#8245ec] group-hover:text-fuchsia-400 transition-colors">
            &lt;
          </span>
          <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Vishal
          </span>
          <span className="text-[#8245ec] group-hover:text-fuchsia-400 transition-colors">
            /
          </span>
          <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Kumar
          </span>
          <span className="text-[#8245ec] group-hover:text-fuchsia-400 transition-colors">
            &gt;
          </span>
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-2 bg-white/[0.03] border border-white/[0.08] rounded-full px-3 py-1.5 backdrop-blur-md">
          {menuItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => handleMenuItemClick(item.id)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-[#8245ec] to-fuchsia-600 text-white shadow-[0_0_15px_rgba(130,69,236,0.5)]"
                      : "text-gray-300 hover:text-white hover:bg-white/[0.06]"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Social Icons */}
        <div className="hidden md:flex items-center space-x-3">
          <a
            href="https://github.com/vishal880c"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-white/[0.04] border border-white/10 text-gray-300 hover:text-white hover:border-[#8245ec] hover:bg-[#8245ec]/20 transition-all duration-300 hover:-translate-y-0.5"
          >
            <FaGithub size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/vishal-kumar-948272322/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-white/[0.04] border border-white/10 text-gray-300 hover:text-white hover:border-[#8245ec] hover:bg-[#8245ec]/20 transition-all duration-300 hover:-translate-y-0.5"
          >
            <FaLinkedin size={18} />
          </a>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
            className="p-2 rounded-lg bg-white/[0.05] border border-white/10 text-[#8245ec] hover:text-white transition-colors"
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
        }`}
      >
        <div className="glass-card rounded-2xl p-5 shadow-2xl">
          <ul className="flex flex-col space-y-2">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleMenuItemClick(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    activeSection === item.id
                      ? "bg-gradient-to-r from-[#8245ec] to-fuchsia-600 text-white"
                      : "text-gray-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="flex items-center space-x-4 mt-4 pt-4 border-t border-white/10 px-2">
            <a
              href="https://github.com/vishal880c"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-white transition-colors"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/vishal-kumar-948272322/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-white transition-colors"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
