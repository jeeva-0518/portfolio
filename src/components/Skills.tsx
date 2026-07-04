import React, { useState } from "react";
import { motion } from "motion/react";
import { SKILL_CATEGORIES } from "../data";
import { Code2, Server, Database, Smartphone, BarChart3, Binary, Settings, ShieldCheck } from "lucide-react";

export const Skills: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const getCategoryIcon = (title: string) => {
    switch (title) {
      case "Programming Languages":
        return <Code2 className="w-5 h-5 text-blue-400" />;
      case "Frontend":
        return <Binary className="w-5 h-5 text-cyan-400" />;
      case "Backend":
        return <Server className="w-5 h-5 text-purple-400" />;
      case "Mobile Development":
        return <Smartphone className="w-5 h-5 text-indigo-400" />;
      case "Database":
        return <Database className="w-5 h-5 text-emerald-400" />;
      case "Data Analytics":
        return <BarChart3 className="w-5 h-5 text-amber-400" />;
      case "Artificial Intelligence":
        return <Settings className="w-5 h-5 text-red-400" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-zinc-400" />;
    }
  };

  const getGlowStyleClass = (title: string) => {
    switch (title) {
      case "Programming Languages": return "hover:border-blue-500/40 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]";
      case "Frontend": return "hover:border-cyan-500/40 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]";
      case "Backend": return "hover:border-purple-500/40 hover:shadow-[0_0_20px_rgba(139,92,246,0.15)]";
      case "Database": return "hover:border-emerald-500/40 hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]";
      case "Data Analytics": return "hover:border-amber-500/40 hover:shadow-[0_0_20px_rgba(245,158,11,0.15)]";
      case "Artificial Intelligence": return "hover:border-red-500/40 hover:shadow-[0_0_20px_rgba(239,68,68,0.15)]";
      default: return "hover:border-cyan-500/40 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]";
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-transparent">
      {/* Background Soft Lights */}
      <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-blue-900/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16 space-y-2">
          <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase">
            STRENGTHS & PROFICIENCIES
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white uppercase tracking-tight">
            Technical Skills
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Skills Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const glowClass = getGlowStyleClass(cat.title);
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`glass-card rounded-2xl p-5 border border-zinc-900 relative overflow-hidden flex flex-col justify-between ${glowClass}`}
              >
                {/* Background soft ambient noise layer */}
                <div className="absolute inset-0 bg-radial from-zinc-950/5 via-transparent to-transparent pointer-events-none" />

                <div className="space-y-4">
                  {/* Category Header */}
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/[0.04] rounded-lg border border-white/5 shrink-0">
                      {getCategoryIcon(cat.title)}
                    </div>
                    <h3 className="font-display font-bold text-xs text-white uppercase tracking-wider">
                      {cat.title}
                    </h3>
                  </div>

                  {/* Skills Sub-list */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {cat.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2.5 py-1 rounded bg-white/[0.03] border border-white/5 text-xs text-zinc-300 font-mono flex items-center gap-1.5 transition-colors hover:text-white hover:border-cyan-500/30"
                      >
                        <span className="w-1 h-1 rounded-full bg-cyan-400" />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Cybernetic telemetry overlay in corner */}
                <div className="text-[9px] font-mono text-zinc-700 mt-4 text-right border-t border-zinc-900/40 pt-2 flex items-center justify-between">
                  <span>CAT_NODE_0{idx + 1}</span>
                  <span className="text-zinc-600">STATE: ACTIVE</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
