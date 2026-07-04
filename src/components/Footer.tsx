import React from "react";
import { GraduationCap, Database, Code2 } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer id="app-footer" className="border-t border-zinc-900 bg-[#050505] py-12 relative z-10 text-center font-mono text-xs text-zinc-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Graphic Divider Accent */}
        <div className="flex items-center justify-center gap-4 text-zinc-800">
          <span className="h-[1px] w-12 bg-zinc-900" />
          <GraduationCap className="w-5 h-5 text-zinc-700" />
          <span className="h-[1px] w-12 bg-zinc-900" />
        </div>

        {/* Text parameters */}
        <div className="space-y-2">
          <div className="text-sm font-bold text-white uppercase tracking-widest">
            © 2028 Jeeva S
          </div>
          <p className="text-zinc-500 max-w-md mx-auto">
            Bachelor of Technology in Artificial Intelligence and Data Science
          </p>
          <div className="flex items-center justify-center gap-3 text-[11px] text-cyan-400">
            <span className="flex items-center gap-1">
              <Database className="w-3.5 h-3.5" />
              Data Analyst
            </span>
            <span className="text-zinc-700">|</span>
            <span className="flex items-center gap-1">
              <Code2 className="w-3.5 h-3.5" />
              Full Stack Developer
            </span>
          </div>
        </div>

        {/* Developer Credit Line */}
        <div className="text-[10px] text-zinc-600 uppercase tracking-wider pt-4 border-t border-zinc-900/40">
          Designed and Developed by <span className="text-zinc-400 font-semibold">Jeeva S</span>
        </div>

      </div>
    </footer>
  );
};
