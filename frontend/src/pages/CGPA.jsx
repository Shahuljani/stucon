import React, { useState } from "react";

export default function CGPA() {
  const [cgpa, setCgpa] = useState("");

  // Logic (UNCHANGED)
  const percentage =
    cgpa !== "" && !isNaN(cgpa)
      ? ((parseFloat(cgpa) - 0.75) * 10).toFixed(2)
      : "";

  return (
    <div className="min-h-screen bg-[#020202] text-white px-4 py-20 relative overflow-hidden">
      
      {/* BACKGROUND DECORATION (REALISTIC DEPTH) */}
      <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-purple-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-xl mx-auto relative z-10">
        
        {/* HEADER SECTION */}
        <div className="mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/5 bg-white/5 text-[10px] uppercase tracking-widest text-gray-400">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
            </svg>
            Academic Tool v.1.1
          </div>
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter">
            Score Precision.
          </h2>
          <p className="text-gray-500 text-sm md:text-base font-light leading-relaxed">
            Standardized conversion for <span className="text-gray-300">JNTUK</span> and <span className="text-gray-300">SACET</span> 
          </p>
        </div>

        {/* CALCULATION CARD */}
        <div className="relative group">
          {/* Subtle Glow Effect */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-white/10 to-transparent rounded-[2rem] blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
          
          <div className="relative bg-black/40 border border-white/10 backdrop-blur-2xl rounded-[2rem] p-6 md:p-10 shadow-2xl">
            
            {/* INPUT FIELD */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400">
                  Current CGPA
                </label>
                <span className="text-[10px] font-mono text-white/20">Range: 0.0 - 10.0</span>
              </div>
              
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  placeholder="8.50"
                  value={cgpa}
                  onChange={(e) => setCgpa(e.target.value)}
                  className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-5 text-2xl md:text-3xl font-bold text-white
                             placeholder:text-white/5 focus:outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5 transition-all"
                />
                <div className="absolute right-6 top-1/2 -translate-y-1/2 text-white/20 font-bold uppercase text-xs tracking-widest pointer-events-none">
                  
                </div>
              </div>
            </div>

            {/* RESULT SECTION */}
            <div className={`mt-10 transition-all duration-700 ${percentage && percentage >= 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
              
              <div className="pt-10 border-t border-white/5 text-center">
                <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-blue-400 mb-2">
                  Metric Result
                </p>

                <div className="text-6xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
                  {percentage}<span className="text-2xl md:text-4xl ml-1 text-white/30">%</span>
                </div>

                {/* VISUAL PROGRESS GAUGE */}
                <div className="mt-8 relative h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-600 via-white to-blue-400 transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  />
                </div>

                {/* FOOTNOTE BOX */}
                <div className="mt-8 p-4 rounded-xl bg-white/[0.02] border border-white/5 flex items-start gap-3 text-left">
                  <svg className="w-4 h-4 text-white/30 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <div>
                    <p className="text-[10px] text-gray-500 font-mono leading-tight">
                      FORMULA: (CGPA − 0.75) × 10
                    </p>
                    <p className="text-[9px] text-gray-600 mt-1 uppercase tracking-tighter">
                      Verified calculation method for professional ATS resume standards.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* MOBILE FOOTER INFO */}
        <div className="mt-12 text-center">
          <p className="text-[10px] text-white/20 uppercase tracking-[0.4em]">
            Precision Engineering • STUCON CORE
          </p>
        </div>

      </div>
    </div>
  );
}