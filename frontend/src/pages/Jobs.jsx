import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/jobs")
      .then(res => setJobs(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-[#020202] text-white px-4 py-20 relative overflow-hidden">
      
      {/* BACKGROUND GRAPHIC ELEMENTS */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-blue-500/5 to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* HEADER SECTION */}
        <div className="mb-16 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] uppercase tracking-[0.2em] text-gray-400 mb-4">
            <svg className="w-3 h-3 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z"></path></svg>
            Live Career Stream
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase italic">
            Job Updates<span className="text-blue-500">.</span>
          </h2>
          <p className="mt-4 text-gray-500 font-light max-w-xl">
            Real-time verified opportunities from the global tech ecosystem, 
            optimized for the StuCon community.
          </p>
        </div>

        {/* JOBS FEED */}
        <div className="grid gap-4">
          {jobs.map(job => (
            <div
              key={job.id}
              className={`group relative border transition-all duration-500 overflow-hidden ${
                openId === job.id 
                ? "border-blue-500/50 bg-[#0a0a0a] shadow-[0_0_40px_rgba(59,130,246,0.1)]" 
                : "border-white/5 bg-[#050505] hover:border-white/20"
              } rounded-2xl`}
            >
              <div className="p-6 md:p-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  
                  {/* JOB INFO */}
                  <div className="flex gap-5 items-start">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                       {/* Placeholder icon since no company logo is in data */}
                       <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold tracking-tight group-hover:text-blue-400 transition-colors">
                        {job.title}
                      </h3>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-sm font-medium text-gray-400 uppercase tracking-wider">{job.company}</span>
                        <span className="w-1 h-1 rounded-full bg-white/20"></span>
                        <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded border border-white/5 text-gray-500 uppercase">Verified</span>
                      </div>
                    </div>
                  </div>

                  {/* ACTION BUTTONS */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setOpenId(openId === job.id ? null : job.id)}
                      className="px-4 py-2 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-all flex items-center gap-2"
                    >
                      {openId === job.id ? "Minimize" : "Details"}
                      <svg className={`w-3 h-3 transition-transform duration-300 ${openId === job.id ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7"></path></svg>
                    </button>
                    
                    <a
                      href={job.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2.5 bg-white text-black text-xs font-black uppercase tracking-widest rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300 shadow-lg shadow-white/5"
                    >
                      Apply Now
                    </a>
                  </div>
                </div>

                {/* EXPANDABLE CONTENT */}
                <div 
                  className={`grid transition-all duration-500 ease-in-out ${
                    openId === job.id ? "grid-rows-[1fr] opacity-100 mt-8" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pt-6 border-t border-white/5">
                      <h4 className="text-[10px] uppercase tracking-[0.2em] text-blue-500 font-bold mb-4">Role Description</h4>
                      <p className="text-gray-400 text-sm leading-relaxed font-light">
                        {job.description}
                      </p>
                      
                      <div className="mt-8 flex flex-wrap gap-4">
                         <div className="flex items-center gap-2 text-[10px] text-gray-500 bg-white/[0.02] px-3 py-1 rounded-md border border-white/5">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            Full-time Position
                         </div>
                         <div className="flex items-center gap-2 text-[10px] text-gray-500 bg-white/[0.02] px-3 py-1 rounded-md border border-white/5">
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064"></path></svg>
                            Remote / On-site
                         </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* EMPTY STATE */}
        {jobs.length === 0 && (
          <div className="py-40 text-center border border-dashed border-white/10 rounded-3xl">
            <div className="animate-pulse text-gray-600 uppercase tracking-widest text-xs font-bold">
              Synchronizing with Database...
            </div>
          </div>
        )}

      </div>
    </div>
  );
}