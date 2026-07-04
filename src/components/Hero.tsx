import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { FileText, ArrowRight, Sparkles, Database, Code2, Cpu } from "lucide-react";
import profilePhoto from "../assets/images/profile.jpg";

export const Hero: React.FC = () => {
  const words = [
    "Data Analyst",
    "Full Stack Developer",
    "AI & ML Enthusiast",
    "Python Developer",
    "Java Developer",
    "React Developer",
    "Flutter Developer"
  ];

  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullWord = words[currentWordIndex];

    const handleType = () => {
      if (!isDeleting) {
        // Typing letters
        setCurrentText(fullWord.substring(0, currentText.length + 1));
        if (currentText === fullWord) {
          // Pause before deleting
          timer = setTimeout(() => setIsDeleting(true), 1500);
          return;
        }
      } else {
        // Deleting letters
        setCurrentText(fullWord.substring(0, currentText.length - 1));
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
        }
      }

      setTypingSpeed(isDeleting ? 40 : 80);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, typingSpeed]);

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Dynamic Futuristic Space Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29370a_1px,transparent_1px),linear-gradient(to_bottom,#1f29370a_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none z-0" />

      {/* Floating Gradient Ambient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none animate-float z-0" style={{ animationDuration: "12s" }} />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none animate-float z-0" style={{ animationDuration: "16s" }} />
      <div className="absolute top-1/3 right-10 w-64 h-64 bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none z-0" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 space-y-8">
        
        {/* Animated Pill Tag */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/5 text-[11px] font-mono tracking-widest text-cyan-400 uppercase select-none shadow-lg shadow-cyan-950/20"
        >
          <Sparkles className="w-3.5 h-3.5 text-yellow-400 animate-pulse" />
          <span>PORTFOLIO SYSTEM_INIT</span>
        </motion.div>

        {/* Display Typography */}
        <div className="space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-black text-5xl sm:text-7xl lg:text-8xl text-white tracking-tight leading-none uppercase"
          >
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400">Jeeva S</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-zinc-400 font-mono text-xs sm:text-sm lg:text-base tracking-wider uppercase"
          >
            B.Tech Artificial Intelligence and Data Science Student
          </motion.p>
        </div>

        {/* Dynamic Typing Animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="h-10 sm:h-12 flex items-center justify-center"
        >
          <p className="font-display font-medium text-lg sm:text-2xl text-zinc-300 tracking-wide uppercase">
            Specializing in <span className="text-cyan-400 border-r-2 border-cyan-400 animate-pulse px-1 font-semibold">{currentText}</span>
          </p>
        </motion.div>

        {/* Brief Tech Micro Cards for Aesthetic layout spacing */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-3 gap-3 max-w-lg mx-auto pt-4 font-mono text-[10px] sm:text-xs text-zinc-400"
        >
          <div className="bg-white/[0.03] p-2.5 rounded-lg border border-white/5 hover:border-cyan-500/30 transition-all flex items-center justify-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>AI CORE</span>
          </div>
          <div className="bg-white/[0.03] p-2.5 rounded-lg border border-white/5 hover:border-cyan-500/30 transition-all flex items-center justify-center gap-1.5">
            <Database className="w-3.5 h-3.5 text-purple-400" />
            <span>DATA ENGINE</span>
          </div>
          <div className="bg-white/[0.03] p-2.5 rounded-lg border border-white/5 hover:border-cyan-500/30 transition-all flex items-center justify-center gap-1.5">
            <Code2 className="w-3.5 h-3.5 text-blue-400" />
            <span>WEB APPS</span>
          </div>
        </motion.div>

        {/* Profile Photo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex justify-center"
        >
          <div className="relative w-48 h-48 rounded-full overflow-hidden border border-white/10 shadow-2xl shadow-cyan-500/20 ring-1 ring-cyan-400/10 bg-zinc-950">
            <img
              src={profilePhoto}
              alt="Jeeva S profile photo"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.onerror = null;
                target.src = "/profile-default.svg";
              }}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          </div>
        </motion.div>

        {/* Core CTA Actions */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6"
        >
          <a
            href="#projects"
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-xs font-mono text-white tracking-widest uppercase transition-all shadow-lg hover:shadow-blue-500/20 flex items-center justify-center gap-2 active:scale-95"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] border border-white/5 hover:border-cyan-500/30 text-xs font-mono text-zinc-300 hover:text-white transition-all flex items-center justify-center gap-2 active:scale-95"
          >
            <FileText className="w-4 h-4" />
            <span>Download Resume</span>
          </a>
        </motion.div>

      </div>

      {/* Decorative Subtle Bottom Glow Vignette */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />
    </section>
  );
};
