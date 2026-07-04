import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Menu, X, User, Code, FileText, Briefcase, Award, MessageSquare } from "lucide-react";

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active section detection
      const sections = ["hero", "about", "education", "skills", "projects", "services", "experience", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "hero", label: "Home", icon: <User className="w-4 h-4" /> },
    { id: "about", label: "About", icon: <User className="w-4 h-4" /> },
    { id: "education", label: "Education", icon: <Award className="w-4 h-4" /> },
    { id: "skills", label: "Skills", icon: <Code className="w-4 h-4" /> },
    { id: "projects", label: "Projects", icon: <Briefcase className="w-4 h-4" /> },
    { id: "services", label: "Services", icon: <Briefcase className="w-4 h-4" /> },
    { id: "experience", label: "Experience", icon: <Briefcase className="w-4 h-4" /> },
    { id: "contact", label: "Contact", icon: <MessageSquare className="w-4 h-4" /> },
  ];

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-[#050505]/80 backdrop-blur-md border-b border-zinc-900 py-3" 
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand/Logo */}
        <a href="#hero" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-blue-500 via-purple-500 to-cyan-400 p-0.5 shadow-lg group-hover:rotate-6 transition-transform">
            <div className="w-full h-full bg-[#050505] rounded-md flex items-center justify-center">
              <span className="font-display font-black text-sm text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                JS
              </span>
            </div>
          </div>
          <div>
            <span className="font-display font-bold text-sm tracking-widest text-white block">
              JEEVA S
            </span>
            <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">
              AI & DATA SCIENCE
            </span>
          </div>
        </a>

        {/* Desktop Nav Items */}
        <nav className="hidden xl:flex items-center gap-1.5 bg-zinc-950/40 p-1.5 rounded-full border border-zinc-900">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`px-4 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase transition-all ${
                activeSection === item.id
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md shadow-blue-500/10 font-medium"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Call to Action Button */}
        <div className="hidden xl:block">
          <a
            href="#contact"
            className="relative px-5 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-xs font-mono text-white tracking-widest uppercase transition-all shadow-md hover:shadow-blue-500/20 active:scale-95"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="xl:hidden p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white cursor-pointer"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="xl:hidden bg-[#050505]/95 border-b border-zinc-900 backdrop-blur-lg py-4 px-4 space-y-2"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-mono tracking-wider uppercase transition-all ${
                activeSection === item.id
                  ? "bg-zinc-900 text-cyan-400 border-l-2 border-cyan-400"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-950"
              }`}
            >
              {item.icon}
              {item.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center block py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-xs font-mono text-white tracking-widest uppercase"
            >
              Hire Me
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};
