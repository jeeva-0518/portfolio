import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Navbar } from "./components/Navbar";
import { BackgroundVideo } from "./components/BackgroundVideo";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Timeline } from "./components/Timeline";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Services } from "./components/Services";
import { Achievements } from "./components/Achievements";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    // 1. Calculate scroll percentage for the custom scroll progress bar
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress(window.scrollY / totalHeight);
      }
    };

    // 2. Track mouse coordinates for the elegant cursor glow background effect
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-500 selection:text-black overflow-x-hidden">
      
      {/* 0. Ambient Video Background Projection Engine */}
      <BackgroundVideo />

      {/* 1. Dynamic Scroll Progress Bar */}
      <div 
        className="scroll-progress-bar" 
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* 2. Interactive Cursor Glow Background Orb */}
      <div 
        className="cursor-glow hidden lg:block"
        style={{ 
          left: `${cursorPos.x}px`, 
          top: `${cursorPos.y}px` 
        }}
      />

      {/* 3. Sticky Modern Glass Navigation Header */}
      <Navbar />

      {/* 4. Full-screen Hero Banner */}
      <Hero />

      {/* 5. Detailed Narrative About Panel */}
      <About />

      {/* 6. Timeline: Education Academic Journey & Professional Experience Focus */}
      <Timeline />

      {/* 7. Hover-glowing Skills Matrix Cards */}
      <Skills />

      {/* 8. Portfolio Project Showcases with dynamic technology filter */}
      <Projects />

      {/* 9. Specialized Developer Services Grid */}
      <Services />

      {/* 10. Achievements & Strengths Highlighter Cards */}
      <Achievements />

      {/* 11. Validated Messaging Form and Direct Social links */}
      <Contact />

      {/* 12. Styled Brand Footer */}
      <Footer />

    </div>
  );
}
