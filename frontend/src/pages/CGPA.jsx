import React, { useState } from "react";

export default function CGPA() {
  const [cgpa, setCgpa] = useState("");

  // internal calculation (not displayed)
  const percentage =
    cgpa !== "" && !isNaN(cgpa)
      ? ((parseFloat(cgpa) - 0.75) * 10).toFixed(2)
      : "";

  return (
    <div className="min-h-screen bg-black text-white px-6 py-12">
      <div className="max-w-3xl mx-auto">

        {/* TITLE */}
        <h2 className="text-3xl font-bold mb-2">
          CGPA to Percentage
        </h2>

        {/* INFO LINE */}
        <p className="text-gray-400 text-sm mb-8">
          Applicable for JNTUK and St. Ann's College of Engineering & Technology (SACET)
          <span className="ml-2 inline-flex items-center justify-center w-4 h-4 rounded-full border border-gray-600 text-xs text-gray-300">
            i
          </span>
        </p>

        {/* INPUT CARD */}
        <div className="bg-[#0f0f0f] border border-gray-800 rounded-xl p-6">
          <label className="block text-sm text-gray-300 mb-2">
            Enter your CGPA
          </label>

          <input
            type="number"
            step="0.01"
            placeholder="Ex: 8.25"
            value={cgpa}
            onChange={(e) => setCgpa(e.target.value)}
            className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gray-500"
          />

          {/* RESULT */}
          {percentage && percentage >= 0 && (
            <div className="mt-6">
              <p className="text-sm text-gray-400 mb-1">
                Converted Percentage
              </p>

              <div className="text-4xl font-bold text-white">
                {percentage}%
              </div>

              {/* VISUAL BAR */}
              <div className="mt-4 w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white transition-all duration-500"
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                />
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
