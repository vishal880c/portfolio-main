import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Work from "./components/Work/Work";
import ProjectsPage from "./components/Work/ProjectsPage";
import Education from "./components/Education/Education";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

const HomePage = () => (
  <div className="relative z-10 pt-20">
    <Navbar />
    <About />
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
      <div className="relative min-h-screen bg-[#05050a] text-white overflow-x-hidden selection:bg-purple-500/30 selection:text-purple-200">
        {/* Ambient Animated Background Orbs */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
          <div className="absolute -top-32 -left-24 w-96 h-96 rounded-full bg-purple-600/20 blur-[130px] animate-float-slow" />
          <div
            className="absolute top-1/3 -right-24 w-[28rem] h-[28rem] rounded-full bg-fuchsia-600/15 blur-[140px] animate-float-slow"
            style={{ animationDelay: "3s" }}
          />
          <div
            className="absolute bottom-0 left-1/3 w-96 h-96 rounded-full bg-indigo-600/15 blur-[130px] animate-float-slow"
            style={{ animationDelay: "6s" }}
          />
        </div>

        {/* Subtle Grid Overlay */}
        <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_10%,#000_65%,transparent_100%)]" />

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
