import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import About from "./components/About/About";
import WhoAmI from "./components/About/WhoAmI";
import Skills from "./components/Skills/Skills";
import Work from "./components/Work/Work";
import ProjectsPage from "./components/Work/ProjectsPage";
import Education from "./components/Education/Education";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

const HomePage = () => (
  <div className="relative z-10 pt-24">
    <Navbar />
    <About />
    <WhoAmI />
    <Skills />
    <Work />
    <Education />
    <Contact />
    <Footer />
  </div>
);

const App = () => {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen bg-gradient-to-br from-[#090d16] via-[#0f172a] to-[#161229] text-slate-100 overflow-x-hidden selection:bg-pink-500/30 selection:text-pink-200">
        {/* Ambient Aurora Background Orbs */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
          <div className="absolute -top-28 -left-24 w-[28rem] h-[28rem] rounded-full bg-sky-500/15 blur-[130px] animate-float-slow" />
          <div
            className="absolute top-1/4 -right-24 w-[30rem] h-[30rem] rounded-full bg-pink-500/15 blur-[140px] animate-float-slow"
            style={{ animationDelay: "3s" }}
          />
          <div
            className="absolute bottom-0 left-1/3 w-[26rem] h-[26rem] rounded-full bg-indigo-500/15 blur-[130px] animate-float-slow"
            style={{ animationDelay: "6s" }}
          />
        </div>

        {/* Subtle Dot Pattern Overlay */}
        <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:28px_28px] opacity-30" />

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
