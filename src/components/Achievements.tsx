import React from "react";
import { motion } from "motion/react";
import { ACHIEVEMENTS } from "../data";
import { Award, Star, Flame, Compass, ShieldCheck } from "lucide-react";

export const Achievements: React.FC = () => {
  const getAchievementIcon = (idx: number) => {
    switch (idx) {
      case 0: return <Award className="w-5 h-5 text-blue-400" />;
      case 1: return <Flame className="w-5 h-5 text-purple-400" />;
      case 2: return <Star className="w-5 h-5 text-cyan-400" />;
      case 3: return <Compass className="w-5 h-5 text-emerald-400" />;
      default: return <ShieldCheck className="w-5 h-5 text-zinc-400" />;
    }
  };

  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16 space-y-2">
          <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase">
            RECOGNITIONS & DRIVE
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white uppercase tracking-tight">
            Core Strengths & Highlights
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Horizontal Staggered Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {ACHIEVEMENTS.map((ach, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-card rounded-2xl p-5 text-center flex flex-col items-center justify-between group"
            >
              {/* Badge visual */}
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-full bg-white/[0.04] flex items-center justify-center border border-white/5 group-hover:scale-110 transition-transform mx-auto shadow-inner">
                  {getAchievementIcon(idx)}
                </div>

                <div className="space-y-1">
                  <h3 className="font-display font-bold text-xs sm:text-sm text-white uppercase tracking-wide">
                    {ach.title}
                  </h3>
                  <p className="text-zinc-400 text-xs leading-relaxed max-w-xs mx-auto">
                    {ach.description}
                  </p>
                </div>
              </div>

              {/* Minimalist tracker tag */}
              <div className="text-[9px] font-mono text-zinc-600 uppercase tracking-widest mt-4">
                STRENGTH // 0{idx + 1}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
