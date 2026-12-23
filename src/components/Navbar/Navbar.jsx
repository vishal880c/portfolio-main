import React, { useState, useEffect } from "react";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  const menuItems = [
    { id: "about", label: "Home" },
    { id: "who-am-i", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "work", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "achievements", label: "Awards" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 30);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress((scrollTop / docHeight) * 100);
      }

      const sectionIds = [...menuItems.map((m) => m.id), "contact"];
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveSection(sectionIds[i]);
          break;
        }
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

  return (
    <header className="fixed top-4 left-0 w-full z-50 px-[5vw] lg:px-[10vw]">
      <nav
        className={`relative rounded-2xl px-4 sm:px-5 py-2.5 flex justify-between items-center transition-all duration-300 border ${
          isScrolled
            ? "bg-[#0a0f16]/85 backdrop-blur-2xl border-white/12 shadow-[0_14px_40px_rgba(0,0,0,0.55)]"
            : "bg-[#0a0f16]/60 backdrop-blur-xl border-white/[0.08]"
        }`}
      >
        {/* Scroll Progress Line */}
        <div
          className="absolute bottom-0 left-4 h-[2px] bg-gradient-to-r from-emerald-400 via-teal-400 to-amber-400 rounded-full transition-all duration-150"
          style={{ width: `calc(${scrollProgress}% - 2rem)` }}
        />

        {/* Brand */}
        <button
          onClick={() => handleMenuItemClick("about")}
          className="flex items-center gap-3 text-left cursor-pointer group"
        >
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 text-[#06080b] font-display font-bold flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.35)] group-hover:scale-105 transition-transform">
            V
          </div>
          <div className="leading-tight">
            <div className="text-sm font-display font-bold text-white tracking-tight">
              Vishal Kumar
            </div>
            <div className="text-[10px] font-mono tracking-[0.16em] text-emerald-400/90 uppercase">
              Full-Stack Dev
            </div>
          </div>
        </button>

        {/* Desktop Pill Nav */}
        <ul className="hidden md:flex items-center gap-1 bg-white/[0.03] border border-white/[0.07] rounded-xl p-1">
          {menuItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => handleMenuItemClick(item.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium tracking-wide transition-all duration-200 ${
                    isActive
                      ? "bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 shadow-[0_0_14px_rgba(16,185,129,0.18)]"
                      : "text-slate-400 hover:text-white border border-transparent"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Right CTA */}
        <div className="hidden md:flex items-center">
          <button
            onClick={() => handleMenuItemClick("contact")}
            className="btn-shimmer inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#06080b] text-xs font-bold transition-all hover:-translate-y-0.5 shadow-[0_0_20px_rgba(16,185,129,0.3)]"
          >
            <span>Hire Me</span>
            <FiArrowUpRight size={14} />
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
            className="p-2 rounded-xl bg-white/[0.06] border border-white/10 text-emerald-300 hover:bg-white/10 transition-colors"
          >
            {isOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 opacity-100 mt-2.5" : "max-h-0 opacity-0"
        }`}
      >
        <div className="glass-card rounded-2xl p-4 shadow-2xl">
          <ul className="flex flex-col space-y-1">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleMenuItemClick(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    activeSection === item.id
                      ? "bg-emerald-500/15 text-emerald-300 border border-emerald-400/30"
                      : "text-slate-300 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li className="pt-2">
              <button
                onClick={() => handleMenuItemClick("contact")}
                className="w-full flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-500 text-[#06080b] text-sm font-bold"
              >
                <span>Hire Me</span>
                <FiArrowUpRight />
              </button>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
