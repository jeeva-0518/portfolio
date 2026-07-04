import React from "react";
import { motion } from "motion/react";
import { EDUCATION_TIMELINE, EXPERIENCES } from "../data";
import { Calendar, GraduationCap, Briefcase, ChevronRight, CheckCircle2 } from "lucide-react";

export const Timeline: React.FC = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-transparent">
      {/* Background soft glow */}
      <div className="absolute top-1/3 right-0 w-72 h-72 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16 space-y-2">
          <span className="text-[10px] font-mono tracking-widest text-purple-400 uppercase">
            PATHWAY TO EXCELLENCE
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white uppercase tracking-tight">
            Education & Journey
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Journey Timeline Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* EDUCATION COLUMN (Takes 6 spans) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="w-6 h-6 text-blue-400" />
              <h3 className="font-display font-bold text-lg text-white uppercase tracking-wider">
                Academic Roadmap (2024–2028)
              </h3>
            </div>

            {/* Vertical educational timeline */}
            <div className="relative border-l-2 border-zinc-900 ml-4 pl-8 space-y-8">
              {EDUCATION_TIMELINE.map((evt, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative space-y-1.5 group"
                >
                  {/* Glowing vertical marker node */}
                  <span className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-white/[0.04] border-2 border-blue-500 flex items-center justify-center transition-all group-hover:scale-125 group-hover:border-cyan-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                  </span>

                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/20 font-mono text-xs font-semibold">
                      {evt.year}
                    </span>
                  </div>

                  <h4 className="font-display font-bold text-sm text-white uppercase tracking-wide group-hover:text-blue-400 transition-colors">
                    {evt.title}
                  </h4>
                  <p className="text-zinc-400 text-xs sm:text-sm font-sans leading-relaxed">
                    {evt.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* EXPERIENCE TIMELINE COLUMN (Takes 5 spans) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="flex items-center gap-3 mb-6">
              <Briefcase className="w-6 h-6 text-purple-400" />
              <h3 className="font-display font-bold text-lg text-white uppercase tracking-wider">
                Professional Focus
              </h3>
            </div>

            {/* Structured modern visual blocks for Experience */}
            <div id="experience" className="space-y-6">
              {EXPERIENCES.map((exp, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="glass-card rounded-2xl p-6 relative overflow-hidden group border border-zinc-900"
                >
                  {/* Subtle top core line accent */}
                  <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${idx === 0 ? "from-blue-500 to-cyan-500" : "from-purple-500 to-pink-500"}`} />

                  <h4 className="font-display font-bold text-base text-white uppercase tracking-wide flex items-center justify-between">
                    <span>{exp.role}</span>
                    <span className="text-[10px] font-mono text-zinc-500 font-normal">FOCUS_ROLE</span>
                  </h4>

                  <ul className="mt-4 space-y-2.5">
                    {exp.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2 text-zinc-400 text-xs leading-relaxed">
                        <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${idx === 0 ? "text-cyan-400" : "text-purple-400"}`} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
