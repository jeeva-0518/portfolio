import React, { useState } from "react";
import { motion } from "motion/react";
import { PROJECTS } from "../data";
import { Github, ExternalLink, Code, Layers, Sparkles } from "lucide-react";

export const Projects: React.FC = () => {
  const [filterTech, setFilterTech] = useState<string>("ALL");

  // Dynamically gather all tech badges to filter by
  const allTechs = ["ALL", "Python", "React", "Machine Learning", "Data Analytics", "Node.js"];

  const filteredProjects = filterTech === "ALL"
    ? PROJECTS
    : PROJECTS.filter((p) => p.technologies.includes(filterTech) || p.title.toLowerCase().includes(filterTech.toLowerCase()));

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-transparent">
      {/* Background Soft Ambient Light */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-cyan-900/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16 space-y-2">
          <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase">
            COMPLETED IMPLEMENTATIONS
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white uppercase tracking-tight">
            Featured Projects
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Dynamic Interactive Filter Pill Row */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {allTechs.map((tech) => (
            <button
              key={tech}
              onClick={() => setFilterTech(tech)}
              className={`px-4 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase transition-all cursor-pointer ${
                filterTech === tech
                  ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/10 font-semibold"
                  : "bg-white/[0.03] border border-white/5 text-zinc-400 hover:text-white"
              }`}
            >
              {tech}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((proj, idx) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card rounded-2xl border border-zinc-900/80 overflow-hidden flex flex-col h-full group"
            >
              {/* Image Preview Container */}
              <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950/20">
                {/* Tech overlay count */}
                <div className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded bg-black/40 border border-white/5 text-[9px] font-mono text-zinc-300 flex items-center gap-1.5 uppercase">
                  <Layers className="w-3 h-3 text-cyan-400" />
                  <span>NODE_0{proj.id}</span>
                </div>

                <img
                  src={proj.imageUrl}
                  alt={proj.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Ambient dark vignette gradient over image */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/25 to-transparent pointer-events-none" />
              </div>

              {/* Card Contents */}
              <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-base text-white group-hover:text-cyan-400 transition-colors uppercase">
                    {proj.title}
                  </h3>
                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed line-clamp-3">
                    {proj.description}
                  </p>
                </div>

                {/* Badge tags */}
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/5 text-[10px] font-mono text-cyan-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Buttons */}
                  <div className="flex items-center gap-3 pt-3 border-t border-zinc-900/60 font-mono text-xs">
                    <a
                      href={proj.githubUrl}
                      onClick={(e) => {
                        if (proj.githubUrl === "#") e.preventDefault();
                      }}
                      className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-white/[0.03] border border-white/5 hover:border-white/10 text-zinc-300 hover:text-white transition-all text-center"
                    >
                      <Github className="w-4 h-4" />
                      <span>Source Code</span>
                    </a>

                    <a
                      href={proj.liveUrl}
                      onClick={(e) => {
                        if (proj.liveUrl === "#") e.preventDefault();
                      }}
                      className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white transition-all text-center"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Demo</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
