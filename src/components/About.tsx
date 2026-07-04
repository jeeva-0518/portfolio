import React from "react";
import { motion } from "motion/react";
import { User, Cpu, GraduationCap, MapPin, Award } from "lucide-react";

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-transparent">
      {/* Background radial soft light */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16 space-y-2">
          <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase">
            WHO AM I
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white uppercase tracking-tight">
            About Me
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Bio Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main narrative card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-center gap-3">
              <User className="w-5 h-5 text-cyan-400" />
              <span className="font-display font-semibold text-sm tracking-widest text-zinc-300 uppercase">
                Profile Overview
              </span>
            </div>

            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
              I am <strong className="text-white font-medium">Jeeva S</strong>, currently pursuing a Bachelor of Technology in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 font-semibold">Artificial Intelligence and Data Science</span> (2024–2028). I specialize in Data Analytics and Full Stack Development.
            </p>

            <p className="text-zinc-400 text-sm leading-relaxed">
              I enjoy building intelligent applications, responsive websites, scalable backend systems, and solving real-world problems using data and Artificial Intelligence. I am passionate about continuous learning, modern technologies, and creating impactful digital solutions.
            </p>

            {/* Micro Highlights */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-900 font-mono text-xs text-zinc-400">
              <div>
                <span className="text-zinc-500 block uppercase text-[10px]">CURRENT ROLE</span>
                <span className="text-zinc-200">Data Analyst / Dev</span>
              </div>
              <div>
                <span className="text-zinc-500 block uppercase text-[10px]">MOTTO</span>
                <span className="text-zinc-200">Solve with intelligence</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Metrics Sidebar Cards */}
          <div className="lg:col-span-5 space-y-4">
            {[
              {
                icon: <GraduationCap className="w-5 h-5 text-purple-400" />,
                title: "Degree & Dept",
                value: "B.Tech AI & Data Science",
                sub: "Artificial Intelligence and Data Science"
              },
              {
                icon: <Cpu className="w-5 h-5 text-blue-400" />,
                title: "Academic Duration",
                value: "2024 – 2028",
                sub: "Currently in progress"
              },
              {
                icon: <Award className="w-5 h-5 text-cyan-400" />,
                title: "Core Expertise",
                value: "Data Analytics & Full Stack",
                sub: "Python, SQL, React, Node.js"
              },
              {
                icon: <MapPin className="w-5 h-5 text-emerald-400" />,
                title: "Location Base",
                value: "India",
                sub: "Open to global collaborations"
              }
            ].map((metric, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white/[0.03] border border-white/5 rounded-xl p-4 flex items-center gap-4 hover:border-cyan-500/30 transition-all shadow-lg"
              >
                <div className="p-2.5 bg-white/[0.04] border border-white/5 rounded-lg shrink-0">
                  {metric.icon}
                </div>
                <div>
                  <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                    {metric.title}
                  </div>
                  <div className="text-sm font-semibold text-white mt-0.5">
                    {metric.value}
                  </div>
                  <div className="text-xs text-zinc-400 font-sans mt-0.5">
                    {metric.sub}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
