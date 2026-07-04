import React, { useState } from "react";
import { motion } from "motion/react";
import { Send, Github, Linkedin, Mail, Compass, Phone, CheckCircle, AlertTriangle } from "lucide-react";

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [status, setStatus] = useState<"IDLE" | "SENDING" | "SUCCESS" | "ERROR">("IDLE");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("SENDING");
    
    // Simulate a reliable premium email action
    setTimeout(() => {
      setStatus("SUCCESS");
      setFormData({ name: "", email: "", phone: "", message: "" });
      
      // Reset back to idle after a duration
      setTimeout(() => setStatus("IDLE"), 4000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-transparent">
      {/* Background Soft Glows */}
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-10 left-10 w-96 h-96 bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16 space-y-2">
          <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase">
            GET IN TOUCH
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white uppercase tracking-tight">
            Contact Me
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Quick Connect & Social Channel Info (5 columns) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h3 className="font-display font-bold text-xl text-white uppercase tracking-wider">
                Let's Build Something Great Together
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed font-light">
                Whether you're looking for a dedicated Data Analyst, Full Stack Developer, or have questions about B.Tech Artificial Intelligence and Data Science applications, please reach out. I will respond to your inquiry promptly.
              </p>
            </div>

            {/* Direct Channel Cards */}
            <div className="space-y-4 font-mono text-xs">
              <div className="flex items-center gap-4 bg-white/[0.03] border border-white/5 rounded-xl p-4 hover:border-cyan-500/30 transition-all shadow-lg">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/20 text-blue-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-zinc-500 text-[10px] uppercase">DIRECT EMAIL</div>
                  <a href="mailto:jeeva05062007@gmail.com" className="text-zinc-200 font-semibold hover:text-cyan-400 transition-colors">
                    jeeva05062007@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-white/[0.03] border border-white/5 rounded-xl p-4 hover:border-cyan-500/30 transition-all shadow-lg">
                <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 text-cyan-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-zinc-500 text-[10px] uppercase">PHONE CONNECTION</div>
                  <a href="tel:+918838222623" className="text-zinc-200 font-semibold hover:text-cyan-400 transition-colors">
                    +91 88382 22623
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Interactive Social Action links */}
            <div className="space-y-3">
              <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                FOLLOW SECURE LINKAGES:
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-white/[0.03] border border-white/5 text-zinc-400 hover:text-white hover:border-cyan-500/30 transition-all flex items-center justify-center shrink-0"
                  title="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>

                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-white/[0.03] border border-white/5 text-zinc-400 hover:text-white hover:border-cyan-500/30 transition-all flex items-center justify-center shrink-0"
                  title="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>

                <a
                  href="mailto:jeeva05062007@gmail.com"
                  className="p-3 rounded-lg bg-white/[0.03] border border-white/5 text-zinc-400 hover:text-white hover:border-cyan-500/30 transition-all flex items-center justify-center shrink-0"
                  title="Email"
                >
                  <Mail className="w-5 h-5" />
                </a>

                <a
                  href="#hero"
                  className="p-3 rounded-lg bg-white/[0.03] border border-white/5 text-zinc-400 hover:text-white hover:border-cyan-500/30 transition-all flex items-center justify-center shrink-0"
                  title="Portfolio"
                >
                  <Compass className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Form container card (7 columns) */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card rounded-2xl p-6 sm:p-8"
            >
              <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs text-zinc-400">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="input-name" className="text-[10px] uppercase tracking-wider text-zinc-500">Your Name</label>
                    <input
                      id="input-name"
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      className="w-full bg-white/[0.02] border border-white/5 focus:border-cyan-500/50 rounded px-4 py-2.5 text-zinc-200 outline-none transition-all placeholder:text-zinc-750"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="input-email" className="text-[10px] uppercase tracking-wider text-zinc-500">Email Address</label>
                    <input
                      id="input-email"
                      type="email"
                      required
                      placeholder="e.g. john@example.com"
                      className="w-full bg-white/[0.02] border border-white/5 focus:border-cyan-500/50 rounded px-4 py-2.5 text-zinc-200 outline-none transition-all placeholder:text-zinc-755"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="input-phone" className="text-[10px] uppercase tracking-wider text-zinc-500">Phone Connection (Optional)</label>
                  <input
                    id="input-phone"
                    type="tel"
                    placeholder="e.g. +91 XXXXX XXXXX"
                    className="w-full bg-white/[0.02] border border-white/5 focus:border-cyan-500/50 rounded px-4 py-2.5 text-zinc-200 outline-none transition-all placeholder:text-zinc-755"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="input-message" className="text-[10px] uppercase tracking-wider text-zinc-500">Message Narrative</label>
                  <textarea
                    id="input-message"
                    rows={4}
                    required
                    placeholder="Write your message details..."
                    className="w-full bg-white/[0.02] border border-white/5 focus:border-cyan-500/50 rounded px-4 py-2.5 text-zinc-200 outline-none transition-all resize-none placeholder:text-zinc-755"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                {/* Form status notification banner */}
                {status === "SUCCESS" && (
                  <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded border border-emerald-500/20 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>Your transmission has been processed successfully!</span>
                  </div>
                )}

                {status === "ERROR" && (
                  <div className="p-3 bg-red-500/10 text-red-400 rounded border border-red-500/20 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    <span>An error occurred while sending. Please try again later.</span>
                  </div>
                )}

                {/* Dynamic Sending Trigger */}
                <button
                  id="btn-send-message"
                  type="submit"
                  disabled={status === "SENDING"}
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:from-zinc-800 disabled:to-zinc-850 text-white font-display font-semibold uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 cursor-pointer active:scale-95 transition-all shadow-md hover:shadow-blue-500/15"
                >
                  <Send className={`w-4 h-4 ${status === "SENDING" ? "animate-spin" : ""}`} />
                  <span>
                    {status === "SENDING" ? "PROCESSING..." : "TRANSMIT MESSAGE"}
                  </span>
                </button>
              </form>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};
