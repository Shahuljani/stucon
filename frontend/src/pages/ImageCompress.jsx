import React, { useState } from "react";

export default function ImageCompress() {
  const [originalFile, setOriginalFile] = useState(null);
  const [originalImage, setOriginalImage] = useState(null);
  const [compressedImage, setCompressedImage] = useState(null);

  const [originalSize, setOriginalSize] = useState(0);
  const [compressedSize, setCompressedSize] = useState(0);

  const [targetSize, setTargetSize] = useState(200);
  const [loading, setLoading] = useState(false);

  /* 📤 Upload Logic - Untouched */
  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setOriginalFile(file);
    setOriginalSize((file.size / 1024).toFixed(2));
    setOriginalImage(URL.createObjectURL(file));
    setCompressedImage(null);
  };

  /* 🔧 Compression Engine - Untouched */
  const compressToTargetSize = () => {
    if (!originalImage || !originalFile) return;

    setLoading(true);

    const img = new Image();
    img.src = originalImage;

    img.onload = async () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      let quality = 0.95;
      let blob = null;

      while (quality > 0.05) {
        blob = await new Promise((resolve) =>
          canvas.toBlob(resolve, "image/jpeg", quality)
        );

        if (blob.size / 1024 <= targetSize) break;
        quality -= 0.05;
      }

      setCompressedSize((blob.size / 1024).toFixed(2));
      setCompressedImage(URL.createObjectURL(blob));
      setLoading(false);
    };
  };

  return (
    <div className="min-h-screen bg-[#000000] text-white px-4 sm:px-6 py-12 md:py-20 font-sans selection:bg-blue-500/30">
      <div className="max-w-5xl mx-auto">
        
        {/* SECTION HEADER - Mobile Optimized */}
        <div className="flex flex-col items-center text-center mb-10 md:mb-16">
          <div className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-4 md:mb-6">
        v1.1
          </div>
          <h2 className="text-3xl md:text-6xl font-black tracking-tighter mb-4">
            IMAGE <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">PRECISION.</span>
          </h2>
          <p className="text-gray-500 max-w-xl text-sm md:text-lg font-light leading-relaxed px-2">
            Professional-grade compression engine optimized for high-speed documentation and ATS compliance.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 md:gap-8 items-start">
          
          {/* CONTROLS COLUMN */}
          <div className="lg:col-span-5 space-y-4 md:space-y-6">
            <div className="bg-[#080808] border border-white/5 rounded-2xl md:rounded-3xl p-6 md:p-8 relative overflow-hidden group shadow-2xl">
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/40 to-transparent"></div>
              
              {/* Custom Upload Area - Mobile Tighter Padding */}
              <label className="relative block group/upload cursor-pointer">
                <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
                <div className={`border border-dashed rounded-xl md:rounded-2xl p-6 md:p-10 flex flex-col items-center transition-all duration-500 
                  ${originalFile ? "border-blue-500/40 bg-blue-500/5" : "border-white/10 hover:border-white/20 hover:bg-white/[0.01]"}`}>
                  
                  <div className="mb-3 md:mb-4">
                    <svg className={`w-8 h-8 md:w-10 md:h-10 ${loading ? "animate-pulse text-blue-500" : "text-gray-600"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path>
                    </svg>
                  </div>
                  <p className="text-xs md:text-sm font-medium text-gray-400 text-center truncate max-w-full">
                    {originalFile ? originalFile.name : "SELECT SOURCE IMAGE"}
                  </p>
                </div>
              </label>

              {/* Target Size Control - Mobile Friendly Range */}
              <div className="mt-6 md:mt-8 space-y-4">
                <div className="flex justify-between items-end">
                  <label className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold">Target Payload</label>
                  <span className="text-blue-500 font-mono text-xs md:text-sm">{targetSize} KB</span>
                </div>
                <input
                  type="range"
                  min="5" 
                  max="1000"
                  value={targetSize}
                  onChange={(e) => setTargetSize(e.target.value)}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-white"
                />
              </div>

              {/* Action Button */}
              <button
                onClick={compressToTargetSize}
                disabled={loading || !originalFile}
                className={`mt-8 md:mt-10 w-full py-3.5 md:py-4 rounded-xl font-bold tracking-widest uppercase text-[10px] md:text-xs transition-all duration-500 flex items-center justify-center gap-3
                  ${loading ? "bg-white/5 text-gray-500 cursor-not-allowed" : 
                    originalFile ? "bg-white text-black hover:bg-gray-200 active:scale-95 shadow-lg" : "bg-white/5 text-gray-700 cursor-not-allowed"}
                `}
              >
                {loading && <div className="w-3 h-3 md:w-4 md:h-4 border-2 border-black/20 border-t-black rounded-full animate-spin"></div>}
                {loading ? "PROCESSING" : "EXECUTE COMPRESSION"}
              </button>
            </div>
            
            {/* REAL-TIME DATA CARD - Mobile Optimized */}
            <div className="bg-[#080808] border border-white/5 rounded-xl md:rounded-2xl p-4 md:p-6 flex justify-around items-center">
                <div className="text-center">
                    <p className="text-[8px] md:text-[9px] uppercase tracking-widest text-gray-600 mb-1">Source</p>
                    <p className="font-mono text-sm md:text-lg">{originalSize || "0.00"}k</p>
                </div>
                <div className="h-6 md:h-8 w-[1px] bg-white/10"></div>
                <div className="text-center">
                    <p className="text-[8px] md:text-[9px] uppercase tracking-widest text-gray-600 mb-1">Optimized</p>
                    <p className={`font-mono text-sm md:text-lg ${compressedSize ? "text-blue-400" : "text-gray-800"}`}>
                        {compressedSize ? `${compressedSize}k` : "--"}
                    </p>
                </div>
            </div>
          </div>

          {/* PREVIEW COLUMN */}
          <div className="lg:col-span-7">
            {!originalImage ? (
              <div className="h-48 md:h-full border border-white/5 bg-white/[0.01] rounded-2xl md:rounded-3xl flex items-center justify-center text-gray-700 text-xs md:text-sm italic font-light">
                Waiting for telemetry data...
              </div>
            ) : (
              <div className="grid gap-4 md:gap-6">
                {/* Original View */}
                <div className="group relative bg-[#080808] border border-white/5 rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-700">
                  <div className="absolute top-3 left-3 z-10 bg-black/60 backdrop-blur-md px-2 md:px-3 py-1 rounded-full text-[8px] md:text-[10px] font-bold border border-white/10 uppercase tracking-widest">
                    Source
                  </div>
                  <img src={originalImage} alt="Original" className="w-full h-auto opacity-40 group-hover:opacity-100 transition-opacity duration-700" />
                </div>

                {/* Compressed View */}
                {compressedImage && (
                  <div className="group relative bg-[#080808] border border-blue-500/20 rounded-2xl md:rounded-3xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-1000 shadow-[0_0_40px_rgba(59,130,246,0.1)]">
                    <div className="absolute top-3 left-3 z-10 bg-blue-500 px-2 md:px-3 py-1 rounded-full text-[8px] md:text-[10px] font-bold text-black uppercase tracking-widest">
                      Output
                    </div>
                    <img src={compressedImage} alt="Compressed" className="w-full h-auto" />
                    
                    <div className="p-4 md:p-6 bg-gradient-to-t from-black to-transparent flex justify-center md:justify-end">
                        <a
                          href={compressedImage}
                          download="stucon-optimized.jpg"
                          className="w-full md:w-auto text-center bg-white text-black px-6 md:px-8 py-3 rounded-full font-bold text-[10px] md:text-xs uppercase tracking-widest active:scale-95 transition-all"
                        >
                          Download Asset
                        </a>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        input[type='range']::-webkit-slider-thumb {
          -webkit-appearance: none;
          height: 14px;
          width: 14px;
          border-radius: 50%;
          background: #ffffff;
          box-shadow: 0 0 10px rgba(59, 130, 246, 0.3);
          cursor: pointer;
        }
        
        .animate-in {
          animation: slideIn 0.6s ease-out forwards;
        }

        @keyframes slideIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 640px) {
          input[type='range']::-webkit-slider-thumb {
            height: 18px;
            width: 18px;
          }
        }
      `}</style>
    </div>
  );
}