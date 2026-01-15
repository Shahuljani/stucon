import React, { useState, useEffect } from "react";
import axios from "axios";

const analysisSteps = [
  "Uploading resume securely",
  "Parsing document structure",
  "Extracting skills and experience",
  "Matching ATS keywords",
  "Running AI analysis model",
  "Finalizing ATS score",
];

export default function ATS() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState("");

  /* 🔄 Progress Simulation (UNCHANGED) */
  useEffect(() => {
    if (!loading) return;
    setStepIndex(0);
    setProgress(0);

    const stepTimer = setInterval(() => {
      setStepIndex((prev) => (prev < analysisSteps.length - 1 ? prev + 1 : prev));
    }, 1800);

    const progressTimer = setInterval(() => {
      setProgress((prev) => (prev < 95 ? prev + 5 : prev));
    }, 400);

    return () => {
      clearInterval(stepTimer);
      clearInterval(progressTimer);
    };
  }, [loading]);

  /* 📤 Submit Resume (UNCHANGED) */
  const submitResume = async () => {
    if (!file) {
      alert("Please upload a resume");
      return;
    }
    const formData = new FormData();
    formData.append("resume", file);
    setLoading(true);
    setResult("");

    try {
      const res = await axios.post("http://localhost:5000/api/ats", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(res.data.analysis);
      setProgress(100);
    } catch (err) {
      alert("ATS analysis failed");
    } finally {
      setLoading(false);
      setFile(null);
    }
  };

  const formatOutput = (text) => {
    return text.replace(/\*\*/g, "").split("\n").filter((line) => line.trim() !== "");
  };

  return (
    <div className="min-h-screen bg-[#020202] text-white px-6 py-24 relative overflow-hidden">
      {/* 3D DEPT GRADIENTS */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-blue-500/5 blur-[120px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        {/* HEADER SECTION */}
        <div className="flex flex-col items-center text-center mb-16">

          <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-4">
            ATS <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">Analyzer.</span>
          </h2>
          <p className="text-gray-500 max-w-xl leading-relaxed font-light">
            Professional-grade parsing of document architecture to optimize 
            your professional profile for automated tracking systems.
          </p>
        </div>

        {/* MAIN ANALYSIS HUB */}
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-b from-white/10 to-transparent rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          
          <div className="relative bg-[#080808] border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl overflow-hidden">
            {/* Realistic Scanline Effect */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none"></div>
            
            <div className="flex flex-col items-center">
              <label className={`relative w-full group cursor-pointer transition-all duration-500 rounded-2xl border-2 border-dashed ${file ? "border-blue-500/50 bg-blue-500/5" : "border-white/5 hover:border-white/20 bg-white/[0.01]"}`}>
                <input type="file" accept=".pdf,.docx" className="hidden" onChange={(e) => setFile(e.target.files[0])} />
                
                <div className="py-16 flex flex-col items-center">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 transition-all duration-500 ${loading ? "bg-blue-500" : "bg-white/5 group-hover:bg-white/10"}`}>
                    {loading ? (
                      <div className="w-8 h-8 border-2 border-white border-t-transparent animate-spin rounded-full"></div>
                    ) : (
                      <svg className="w-8 h-8 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
                    )}
                  </div>
                  <p className="text-sm font-medium tracking-wide">
                    {file ? file.name : "Select Resume (PDF/DOCX)"}
                  </p>
                  <p className="text-xs text-gray-600 mt-2 italic font-light">Max file size: 5MB</p>
                </div>
              </label>

              <button
                onClick={submitResume}
                disabled={loading}
                className={`mt-10 w-full md:w-auto px-12 py-4 rounded-full font-bold tracking-widest text-xs uppercase transition-all duration-500 ${loading ? "bg-white/5 text-gray-600" : "bg-white text-black hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.1)]"}`}
              >
                {loading ? "Processing Core..." : "Initiate Analysis"}
              </button>
            </div>
          </div>
        </div>

        {/* PROGRESS SYSTEM */}
        {loading && (
          <div className="mt-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="bg-[#080808] border border-white/10 rounded-2xl p-6 md:p-8">
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-blue-500">{analysisSteps[stepIndex]}</span>
                <span className="text-[10px] font-mono text-gray-500">{progress}%</span>
              </div>
              <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* ANALYTICS REPORT */}
        {result && (
          <div className="mt-12 animate-in fade-in zoom-in-95 duration-700">
            <div className="bg-[#080808] border border-white/10 rounded-3xl p-8 md:p-12">
              <div className="flex items-center gap-4 mb-10 pb-6 border-b border-white/5">
                <div className="w-2 h-8 bg-blue-500 rounded-full"></div>
                <h3 className="text-2xl font-bold tracking-tight">Intelligence Report</h3>
              </div>

              <div className="grid gap-4">
                {formatOutput(result).map((line, index) => (
                  <div key={index} className="group relative p-5 bg-white/[0.02] border border-white/5 rounded-xl hover:bg-white/[0.04] transition-all">
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-0 bg-blue-500 group-hover:h-1/2 transition-all duration-500"></div>
                    <p className="text-gray-400 text-sm leading-relaxed font-light">{line}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-blue-500/10 to-transparent border border-blue-500/20">
                <p className="text-xs text-blue-400 font-bold uppercase tracking-widest mb-2">Final Recommendation</p>
                <p className="text-sm text-gray-300 font-light">Follow the insights above to improve your ranking probability by up to 85%.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}