import React, { useState, useEffect } from "react";
import logo from "../assets/logo.png"; // ✅ LOGO IMPORT

export default function PageLoader() {
  const [statusIndex, setStatusIndex] = useState(0);

  // Creative/Funny "Loading" sequences for students
  const statuses = [
    "Initializing StuCon Core...",
    "Optimizing CGPA algorithms...",
    "Brewing digital coffee...",
    "Vetting job opportunities...",
    "Polishing resume pixels...",
    "Bypassing the 'Procrastination' protocol...",
    "Compiling future success...",
    "Checking for last-minute errors...",
    "Almost there, stay professional..."
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setStatusIndex((prev) => (prev + 1) % statuses.length);
    }, 1200);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-[9999] bg-[#000000] flex flex-col items-center justify-center overflow-hidden">
      
      {/* BACKGROUND DEPTH GRID */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-transparent"></div>

      {/* CENTER LOGO ANIMATION (PULSING 3D LOOK) */}
      <div className="relative mb-12">
        <div className="absolute inset-0 bg-white/20 blur-3xl rounded-full animate-pulse-slow"></div>
        <img 
          src={logo} 
          alt="StuCon" 
          className="h-20 w-auto relative z-10 animate-float grayscale brightness-200"
        />
      </div>

      {/* LOGO TEXT */}
      <div className="text-white font-black tracking-[0.5em] text-xs uppercase mb-8 opacity-40">
        System Initializing
      </div>

      {/* FUNNY STATUS LOG */}
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-6 py-3 rounded-full backdrop-blur-md">
          {/* Real-time "Blinking" Processor Icon */}
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </div>
          
          <p className="text-gray-400 font-mono text-[11px] md:text-xs tracking-wider min-w-[200px] text-center">
            {statuses[statusIndex]}
          </p>
        </div>
      </div>

      {/* PROGRESS BAR (STYLE ONLY) */}
      <div className="mt-12 w-48 h-[2px] bg-white/5 rounded-full overflow-hidden relative">
        <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-transparent via-blue-500 to-transparent w-full animate-loading-bar"></div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-15px) scale(1.05); }
        }

        @keyframes pulse-slow {
          0%, 100% { opacity: 0.1; transform: scale(0.8); }
          50% { opacity: 0.3; transform: scale(1.2); }
        }

        @keyframes loading-bar {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }

        .animate-loading-bar {
          animation: loading-bar 2s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
}