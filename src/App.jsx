import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import About from "./components/About/About";
import TechMarquee from "./components/TechMarquee";
import WhoAmI from "./components/About/WhoAmI";
import Skills from "./components/Skills/Skills";
import Work from "./components/Work/Work";
import ProjectsPage from "./components/Work/ProjectsPage";
import Education from "./components/Education/Education";
import Achievements from "./components/Achievements/Achievements";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

const HomePage = () => (
  <div className="relative z-10 pt-24">
    <Navbar />
    <About />
    <TechMarquee />
    <WhoAmI />
    <Skills />
    <Work />
    <Education />
    <Achievements />
    <Contact />
    <Footer />
  </div>
);

const App = () => {
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <BrowserRouter>
      <div className="relative min-h-screen bg-[#06080b] text-slate-100 overflow-x-hidden selection:bg-emerald-500/30 selection:text-emerald-200">
        {/* Interactive Cursor Spotlight */}
        <div
          className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300 hidden md:block"
          style={{
            background: `radial-gradient(620px circle at ${mousePos.x}px ${mousePos.y}px, rgba(16, 185, 129, 0.085), transparent 60%)`,
          }}
        />

        {/* Ambient Carbon Mesh Orbs */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
          <div className="absolute -top-40 -left-32 w-[32rem] h-[32rem] rounded-full bg-emerald-500/12 blur-[140px] animate-float-slow" />
          <div
            className="absolute top-1/3 -right-32 w-[30rem] h-[30rem] rounded-full bg-amber-500/10 blur-[150px] animate-float-slow"
            style={{ animationDelay: "4s" }}
          />
          <div
            className="absolute bottom-0 left-1/4 w-[28rem] h-[28rem] rounded-full bg-teal-500/10 blur-[140px] animate-float-slow"
            style={{ animationDelay: "8s" }}
          />
        </div>

        {/* Crisp Architectural Grid */}
        <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_80%_65%_at_50%_15%,#000_60%,transparent_100%)]" />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/projects"
            element={
              <div className="relative z-10">
                <ProjectsPage />
                <Footer />
              </div>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
