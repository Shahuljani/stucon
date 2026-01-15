import React from "react";
import logo from "../assets/logo.png"; 

export default function Home() {
  return (
    <div className="bg-[#020202] text-white selection:bg-blue-500/30 selection:text-blue-200">
      
      {/* ================= BACKGROUND GLOWS (3D DEPTH) ================= */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-900/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-900/10 blur-[120px] rounded-full" />
      </div>

      {/* ================= LOGO MARQUEE (SMALLER & CONTINUOUS) ================= */}
      <section className="relative w-full py-4 border-b border-white/5 bg-black/50 backdrop-blur-md overflow-hidden z-20">
        <div className="flex marquee-container">
          <LogoTrack />
          <LogoTrack />
          <LogoTrack />
        </div>
      </section>

      {/* ================= HERO SECTION (3D IMPACT) ================= */}
      <section className="relative min-h-screen flex flex-col justify-center items-center px-6 overflow-hidden">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-50"></div>
        
        <div className="relative z-10 flex flex-col items-center">
          <div className="mb-8 animate-float">
            <img src={logo} alt="StuCon Logo" className="h-20 w-auto drop-shadow-[0_0_25px_rgba(255,255,255,0.3)]" />
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-medium mb-6 uppercase tracking-widest">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            v.1.1
          </div>

          <h1 className="text-5xl md:text-8xl font-black text-center tracking-tighter leading-tight">
            Elevate Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Future.</span>
          </h1>

          <p className="mt-8 text-lg md:text-xl text-gray-400 max-w-2xl text-center leading-relaxed font-light">
            A hyper-centralized ecosystem for verified career updates, 
            academic precision tools, and next-gen placement resources.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-6 w-full max-w-md">
            <button className="flex-1 px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
              Launch Platform
            </button>
            <button className="flex-1 px-8 py-4 border border-white/10 rounded-full hover:bg-white/5 backdrop-blur-sm transition-all">
              View Roadmap
            </button>
          </div>
        </div>
      </section>

      {/* ================= SERVICES (CARDS WITH HOVER DEPTH) ================= */}
      <section className="relative py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Powerful Features.<br/>Zero Cost.</h2>
            </div>
            <p className="text-gray-500 text-lg">Every tool you need to break into the industry.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <FeatureCard 
              icon="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              title="Verified Opportunities" 
              desc="Manually vetted job listings from top-tier tech firms and startups." 
            />
            <FeatureCard 
              icon="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
              title="Academic Precision" 
              desc="Military-grade CGPA converters used by university placement cells." 
            />
            <FeatureCard 
              icon="M13 10V3L4 14h7v7l9-11h-7z"
              title="ATS Optimization" 
              desc="AI-driven resume scoring to bypass automated screening bots." 
            />
          </div>
        </div>
      </section>

      {/* ================= THE STACK SECTION (NEW) ================= */}
      <section className="py-32 bg-[#050505] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="absolute -inset-10 bg-blue-500/20 blur-3xl rounded-full"></div>
            <div className="relative border border-white/10 rounded-2xl bg-black p-4 aspect-video shadow-2xl overflow-hidden group">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>
               <div className="flex gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
               </div>
               <div className="space-y-3 opacity-50">
                  <div className="h-4 w-3/4 bg-white/10 rounded"></div>
                  <div className="h-4 w-1/2 bg-white/10 rounded"></div>
                  <div className="h-4 w-5/6 bg-white/10 rounded"></div>
               </div>
               <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-4xl font-bold tracking-widest text-white/20 group-hover:text-white/40 transition-all">DASHBOARD</span>
               </div>
            </div>
          </div>
          <div>
            <h2 className="text-4xl font-bold mb-6">Designed for the Modern Student.</h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              We stripped away the clutter of traditional job boards. No ads, no tracking, just high-fidelity data and clean interfaces.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm font-medium">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                Real-time Syncing Across Devices
              </li>
              <li className="flex items-center gap-3 text-sm font-medium">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                Dark Mode Native Architecture
              </li>
              <li className="flex items-center gap-3 text-sm font-medium">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                Verified Admin Curated Content
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ================= STEP-BY-STEP (VISUAL) ================= */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-20">The Deployment Workflow</h2>
          <div className="space-y-12">
            <StepCard num="01" title="Instant Access" text="No registration walls. Jump straight into the career dashboard instantly." />
            <StepCard num="02" title="Smart Filtering" text="Filter by tech stack, location, or salary range with real-time updates." />
            <StepCard num="03" title="Tool Integration" text="Convert grades and check resume compatibility within the same tab." />
            <StepCard num="04" title="Direct Apply" text="One-click links to official company portals for maximum security." />
          </div>
        </div>
      </section>

      {/* ================= CALL TO ACTION (ULTRA REALISTIC) ================= */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-600 to-purple-700 p-12 md:p-24 text-center">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
          <h2 className="text-4xl md:text-6xl font-black mb-8 relative z-10">Ready to start your<br/>professional journey?</h2>
          <p className="text-white/80 text-xl mb-12 max-w-xl mx-auto relative z-10">Join thousands of students who have secured placements using StuCon tools.</p>
          <button className="relative z-10 px-12 py-5 bg-black text-white font-bold rounded-full hover:bg-white hover:text-black transition-all duration-500 shadow-2xl">
            Get Started For Free
          </button>
        </div>
      </section>

      {/* ================= STYLES ================= */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }

        .marquee-container {
          display: flex;
          width: 300%;
          animation: marquee 20s linear infinite;
        }

        .logo-track {
          display: flex;
          align-items: center;
          justify-content: space-around;
          width: 33.33%;
          padding: 0 20px;
        }

        .logo-track img {
          height: 18px; /* Smaller as requested */
          filter: grayscale(1) brightness(2);
          opacity: 0.5;
          transition: all 0.3s;
        }

        .logo-track img:hover {
          filter: grayscale(0) brightness(1);
          opacity: 1;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        .animate-float {
          animation: float 4s ease-in-out infinite;
        }

        /* Smooth Mobile Scaling */
        @media (max-width: 768px) {
          .logo-track img { height: 14px; }
          .marquee-container { animation-duration: 15s; }
        }
      `}</style>
    </div>
  );
}

/* ================= HELPER COMPONENTS ================= */

function LogoTrack() {
  return (
    <div className="logo-track">
      <img src="https://img.icons8.com/?size=100&id=17949&format=png&color=000000" alt="Google" />
      <img src="https://img.icons8.com/?size=100&id=L4fVTj2H2Fcl&format=png&color=000000" alt="Amazon" />
      <img src="https://img.icons8.com/?size=100&id=22989&format=png&color=000000" alt="Microsoft" />
      <img src="https://cdn.simpleicons.org/accenture/white" alt="Accenture" />
      <img src="https://cdn.simpleicons.org/tcs/white" alt="TCS" />
      <img src="https://cdn.simpleicons.org/infosys/white" alt="Infosys" />
      <img src="https://cdn.simpleicons.org/wipro/white" alt="Wipro" />
    </div>
  );
}

function FeatureCard({ icon, title, desc }) {
  return (
    <div className="group relative p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 transition-all duration-500">
      <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={icon}></path>
        </svg>
      </div>
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      <p className="text-gray-500 leading-relaxed group-hover:text-gray-300 transition-colors">{desc}</p>
    </div>
  );
}

function StepCard({ num, title, text }) {
  return (
    <div className="flex gap-8 group">
      <div className="text-4xl font-black text-white/10 group-hover:text-blue-500/30 transition-colors italic">{num}</div>
      <div className="pt-2 border-l border-white/10 pl-8 group-hover:border-blue-500 transition-colors">
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-gray-500 max-w-xl">{text}</p>
      </div>
    </div>
  );
}