import React, { useState } from "react";

export default function RemoveBg() {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleUpload = async () => {
    if (!image) return; // Alert removed for a smoother professional feel

    const formData = new FormData();
    formData.append("image", image);

    setLoading(true);
    setStatus("INITIALIZING UPLOAD");

    try {
      const res = await fetch("http://localhost:5000/api/remove-bg", {
        method: "POST",
        body: formData,
      });

      setStatus("PROCESSING NEURAL ENGINE");

      const blob = await res.blob();
      setStatus("EXTRACTING ALPHA CHANNEL");

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "stucon_bg_removed.png";
      a.click();

      setStatus("SEQUENCE COMPLETE");

    } catch (err) {
      setStatus("COMMUNICATION ERROR");
    } finally {
      setLoading(false);
      setTimeout(() => setStatus(""), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-[#020202] text-white flex flex-col items-center justify-center px-6 py-12">
      
      {/* DECORATIVE BACKGROUND ELEMENTS */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-lg h-64 bg-blue-600/10 blur-[120px] rounded-full" />
      </div>

      <div className="w-full max-w-lg relative z-10">
        
        {/* HEADER SECTION */}
        <div className="text-center mb-10">
          <div className="inline-block px-4 py-1 rounded-full border border-white/10 bg-white/5 text-[9px] uppercase tracking-[0.4em] text-blue-400 font-bold mb-4">
            AI Vision Module
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-2">
            OBJECT <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 font-light italic">ISOLATION.</span>
          </h2>
          <p className="text-gray-500 text-sm md:text-base font-light tracking-wide max-w-xs mx-auto">
            Extract subjects with professional precision. Transparent PNG output ready for placement portfolios.
          </p>
        </div>

        {/* MAIN INTERFACE CARD */}
        <div className="relative bg-[#080808] border border-white/5 rounded-[2.5rem] p-6 md:p-10 shadow-2xl overflow-hidden group transition-all duration-500 hover:border-white/10">
          {/* Subtle Scanline Effect */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] z-10 pointer-events-none bg-[length:100%_2px,3px_100%]" />

          {/* UPLOAD ZONE */}
          <label className="relative z-20 block cursor-pointer group/zone">
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => setImage(e.target.files[0])}
            />

            <div className={`relative flex flex-col items-center justify-center border border-dashed rounded-[1.5rem] p-10 md:p-16 transition-all duration-700 
              ${image ? "border-blue-500/40 bg-blue-500/[0.02]" : "border-white/10 hover:border-white/20 bg-white/[0.01] hover:bg-white/[0.03]"}`}>
              
              {/* Animated Target Reticle */}
              <div className="absolute inset-4 border border-white/5 rounded-[1rem] pointer-events-none group-hover/zone:scale-105 transition-transform duration-700" />

              {/* Upload Icon/Loader */}
              <div className="relative mb-6">
                <div className={`w-16 h-16 rounded-full border-[0.5px] flex items-center justify-center transition-all duration-500
                  ${loading ? "border-blue-500 scale-110" : "border-white/20 group-hover/zone:border-white/40"}`}>
                  
                  {loading ? (
                    <div className="w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <svg className="w-6 h-6 text-gray-400 group-hover/zone:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 4v16m8-8H4" />
                    </svg>
                  )}
                </div>
                {/* Visual Depth Glow */}
                <div className={`absolute inset-0 bg-blue-500/20 blur-xl rounded-full transition-opacity duration-500 ${loading ? "opacity-100" : "opacity-0"}`} />
              </div>

              <div className="text-center">
                <p className="text-sm font-bold tracking-widest text-white uppercase group-hover/zone:tracking-[0.2em] transition-all">
                  {image ? "ASSET LOADED" : "UPLOAD SOURCE"}
                </p>
                <p className="text-[10px] text-gray-500 font-mono mt-2 truncate max-w-[200px]">
                  {image ? image.name : "RAW DATA (JPG, PNG, WEBP)"}
                </p>
              </div>
            </div>
          </label>

          {/* STATUS DISPLAY */}
          <div className="h-6 mt-8 flex items-center justify-center">
            {status ? (
              <div className="flex items-center gap-3">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                <span className="text-[10px] font-mono tracking-[0.2em] text-blue-400 animate-pulse uppercase">
                  {status}
                </span>
              </div>
            ) : (
              <div className="text-[10px] font-mono tracking-[0.2em] text-gray-700 uppercase">System Ready</div>
            )}
          </div>

          {/* PROCESS BUTTON */}
          <button
            onClick={handleUpload}
            disabled={loading || !image}
            className={`relative mt-6 w-full py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.4em] transition-all duration-500 overflow-hidden
              ${loading || !image
                ? "bg-white/[0.03] text-gray-700 cursor-not-allowed border border-white/5"
                : "bg-white text-black hover:scale-[1.02] shadow-[0_20px_40px_rgba(0,0,0,0.4)] active:scale-95 border border-transparent"
              }
            `}
          >
            <span className="relative z-10">
              {loading ? "Executing Isolation..." : "Process Background"}
            </span>
          </button>
        </div>

        {/* FOOTER METADATA */}
        <div className="mt-8 flex justify-between px-2">
            <div className="text-[9px] font-mono text-gray-600 uppercase tracking-widest">Latency: ~2.4ms</div>
            <div className="text-[9px] font-mono text-gray-600 uppercase tracking-widest">Engine: v.1.1</div>
        </div>
      </div>

      <style>{`
        @keyframes scanline {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        
        .bg-grid {
          background-size: 40px 40px;
          background-image: radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px);
        }
      `}</style>
    </div>
  );
}