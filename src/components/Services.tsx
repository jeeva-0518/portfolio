import React from "react";
import { motion } from "motion/react";
import { SERVICES } from "../data";
import { BarChart3, Presentation, Terminal, Database, Laptop, Bot, Code2, Smartphone } from "lucide-react";

export const Services: React.FC = () => {
  const getServiceIcon = (title: string) => {
    switch (title) {
      case "Data Analytics":
        return <BarChart3 className="w-5 h-5 text-blue-400" />;
      case "Dashboard Development":
        return <Presentation className="w-5 h-5 text-cyan-400" />;
      case "Full Stack Development":
        return <Terminal className="w-5 h-5 text-purple-400" />;
      case "Frontend Development":
        return <Laptop className="w-5 h-5 text-indigo-400" />;
      case "Backend Development":
        return <Database className="w-5 h-5 text-emerald-400" />;
      case "AI & Machine Learning Solutions":
        return <Bot className="w-5 h-5 text-red-400" />;
      case "Web Development":
        return <Code2 className="w-5 h-5 text-blue-400" />;
      case "Mobile App Development":
        return <Smartphone className="w-5 h-5 text-yellow-400" />;
      default:
        return <Terminal className="w-5 h-5 text-zinc-400" />;
    }
  };

  return (
    <section id="services" className="py-24 relative overflow-hidden bg-transparent">
      {/* Background Soft Ambient Glow */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-purple-900/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16 space-y-2">
          <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase">
            SOPHISTICATED CAPABILITIES
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white uppercase tracking-tight">
            Services & Solutions
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((srv, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="glass-card rounded-2xl p-5 border border-zinc-900 flex flex-col justify-between hover:border-purple-500/20 group"
            >
              <div className="space-y-4">
                {/* Circle Icon Container */}
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  {getServiceIcon(srv.title)}
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display font-bold text-sm text-white uppercase tracking-wide group-hover:text-cyan-400 transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-zinc-400 text-xs leading-relaxed">
                    {srv.description}
                  </p>
                </div>
              </div>

              {/* Decorative Subtle Line */}
              <div className="w-full h-[1px] bg-zinc-900/40 mt-5" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
