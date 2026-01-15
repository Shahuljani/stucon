import React, { useState } from "react";

export default function Convert() {
  const [file, setFile] = useState(null);
  const [mode, setMode] = useState("doc_to_pdf");
  const [loading, setLoading] = useState(false);

  // LOGIC REMAINS UNTOUCHED
  const handleSubmit = async () => {
    if (!file) {
      alert("Please upload a file");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);
    formData.append("type", mode);
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/convert", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Conversion failed");
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      if (mode === "doc_to_pdf") {
        a.download = file.name.replace(/\.docx$/i, ".pdf");
      } else {
        a.download = file.name.replace(/\.pdf$/i, ".docx");
      }
      a.click();
    } catch (err) {
      alert("Conversion failed. Please try another file.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020202] text-white flex flex-col items-center justify-center px-6 relative overflow-hidden">
      
      {/* 3D DEEP BACKGROUND ELEMENTS */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="w-full max-w-[480px] z-10">
        {/* VERSION TAG */}
        <div className="flex justify-center mb-8">

        </div>

        {/* MAIN CONVERTER CARD */}
        <div className="relative group transition-all duration-700">
          {/* Realistic Glow Effect */}
          <div className="absolute -inset-0.5 bg-gradient-to-b from-white/10 to-transparent rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          
          <div className="relative bg-[#080808] border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl backdrop-blur-xl">
            
            {/* Header */}
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-black tracking-tighter mb-2 bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent italic">
                DOCUMENT PROTOCOL
              </h2>
              <p className="text-xs uppercase tracking-[0.2em] text-gray-500 font-medium">
                PDF - DOC in V.1.2
              </p>
            </div>

            {/* Mode Selection with custom styling */}
            <div className="mb-8">
              <label className="text-[10px] uppercase tracking-widest text-gray-500 mb-3 block font-bold">Conversion Vector</label>
              <select
                value={mode}
                onChange={(e) => {
                  setMode(e.target.value);
                  setFile(null);
                }}
                className="w-full bg-black border border-white/5 rounded-xl px-5 py-4 text-sm text-gray-300 focus:outline-none focus:border-white/20 transition-all appearance-none cursor-pointer"
              >
                <option value="doc_to_pdf">DOCX → PDF (System Native)</option>
                <option value="pdf_to_doc">PDF → DOCX (Beta v.1.2 Integration)</option>
              </select>
            </div>

            {/* Upload Area */}
            <label className={`relative flex flex-col items-center justify-center border border-dashed rounded-2xl p-10 cursor-pointer transition-all duration-500 group/drop
              ${file ? "border-white/40 bg-white/[0.03]" : "border-white/10 hover:border-white/20 hover:bg-white/[0.01]"}
            `}>
              <input
                type="file"
                accept={mode === "doc_to_pdf" ? ".docx" : ".pdf"}
                className="hidden"
                onChange={(e) => setFile(e.target.files[0])}
              />

              {/* Status Icon */}
              <div className="relative mb-6">
                {loading ? (
                    <div className="w-14 h-14 rounded-full border-[3px] border-white/5 border-t-white animate-spin"></div>
                ) : (
                    <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center group-hover/drop:scale-110 transition-transform duration-500">
                        {file ? (
                            <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                        ) : (
                            <svg className="w-6 h-6 text-gray-600 group-hover/drop:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
                        )}
                    </div>
                )}
              </div>

              <p className="text-sm font-light tracking-wide text-gray-400 text-center max-w-[200px] leading-relaxed">
                {file ? (
                    <span className="text-white font-medium break-all">{file.name}</span>
                ) : (
                    mode === "doc_to_pdf" ? "Drop DOCX archive here or click to browse" : "Drop PDF archive here or click to browse"
                )}
              </p>
            </label>

            {/* Error/Notice Box */}
            {mode === "pdf_to_doc" && (
              <div className="mt-6 p-4 rounded-xl bg-red-500/5 border border-red-500/10">
                <p className="text-[10px] text-red-400/80 leading-relaxed text-center uppercase tracking-tighter">
                  Warning: Layout structural integrity is not guaranteed in Beta v.1.2. 
                  Optimized for Text-Heavy documents.
                </p>
              </div>
            )}

            {/* Action Button */}
            <button
              onClick={handleSubmit}
              disabled={loading}
              className={`mt-10 w-full py-5 rounded-2xl font-bold tracking-[0.2em] uppercase text-xs transition-all duration-500
                ${loading 
                  ? "bg-white/5 text-white/20 cursor-not-allowed shadow-none" 
                  : "bg-white text-black hover:bg-gray-200 active:scale-95 shadow-[0_10px_30px_rgba(255,255,255,0.1)]"}
              `}
            >
              {loading ? "Decrypting & Converting..." : "Execute Conversion"}
            </button>
          </div>
        </div>

        {/* Footer Credit for this section */}

      </div>

      {/* BACKGROUND GRID (matches home) */}
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
    </div>
  );
}