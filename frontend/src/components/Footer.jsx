import React from "react";
import logo from "../assets/logo.png"; // ✅ LOGO IMPORT

export default function Footer() {
  return (
    <footer className="relative bg-[#000000] border-t border-white/5 text-gray-500 overflow-hidden">
      {/* SUBTLE BACKGROUND TEXT FOR DESIGN DEPTH */}
      <div className="absolute -bottom-10 -right-10 text-[12rem] font-black text-white/[0.02] select-none pointer-events-none tracking-tighter">
        STUCON
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="grid gap-16 md:grid-cols-4 lg:grid-cols-5">
          
          {/* BRANDING SECTION */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6 grayscale brightness-200">
              <img src={logo} alt="StuCon Logo" className="h-8 w-auto opacity-80" />
              <span className="text-white font-bold tracking-widest text-xl uppercase">StuCon</span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm font-light text-gray-400">
              The premier ecosystem for student professional growth. 
              Delivering verified career data and military-grade academic tools 
              within a zero-cost, high-performance platform.
            </p>
            <div className="mt-8 flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-white/30">
              <span className="w-8 h-[1px] bg-white/10"></span>
              Revision v.1.1
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-white font-bold text-xs uppercase tracking-[0.3em] mb-6">
              Ecosystem
            </h3>
            <ul className="space-y-4 text-sm font-medium">
              <li className="hover:text-white transition-colors cursor-pointer flex items-center gap-2">
                <span className="w-1 h-1 bg-blue-500 rounded-full"></span>
                Job Opportunities
              </li>
              <li className="hover:text-white transition-colors cursor-pointer flex items-center gap-2">
                <span className="w-1 h-1 bg-blue-500 rounded-full"></span>
                CGPA Conversion
              </li>
              <li className="hover:text-white transition-colors cursor-pointer flex items-center gap-2">
                <span className="w-1 h-1 bg-blue-500 rounded-full"></span>
                ATS Analyzer
              </li>
              <li className="hover:text-white transition-colors cursor-pointer flex items-center gap-2">
                <span className="w-1 h-1 bg-blue-500 rounded-full"></span>
                Admin Portal
              </li>
            </ul>
          </div>

          {/* ARCHITECTURE */}
          <div>
            <h3 className="text-white font-bold text-xs uppercase tracking-[0.3em] mb-6">
              Architecture
            </h3>
            <p className="text-sm leading-relaxed font-light mb-4">
              Engineered for ultra-low latency and precision. Optimized for all modern mobile hardware.
            </p>
            <div className="flex gap-4 grayscale opacity-40">
                {/* Minimalist Tech Icons */}
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M13 2L3 14h9v8l10-12h-9l1px-8z"></path></svg>
            </div>
          </div>

          {/* ATTRIBUTION */}
          <div>
            <h3 className="text-white font-bold text-xs uppercase tracking-[0.3em] mb-6">
              Intelligence
            </h3>
            <p className="text-xs leading-relaxed font-light text-gray-500">
              Architected and Developed by
            </p>
            <p className="text-sm text-white font-bold mt-1 tracking-wider">
              ATX AI
            </p>
          </div>

        </div>

        {/* BOTTOM SECTION */}
        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-[10px] uppercase tracking-widest font-medium text-gray-600">
            © 2026 StuCon • Secure Student Platform
          </div>
          
          <div className="flex gap-8 text-[10px] uppercase tracking-widest font-bold">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Protocol</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
            <span className="text-white/20">Status: Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}