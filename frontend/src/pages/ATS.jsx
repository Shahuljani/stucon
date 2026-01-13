import React, { useState, useEffect } from "react";
import axios from "axios";

const analysisSteps = [
  "Uploading resume securely…",
  "Parsing document structure…",
  "Extracting skills & experience…",
  "Matching ATS keywords…",
  "Running AI analysis model…",
  "Finalizing ATS score…",
];

export default function ATS() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState("");

  /* 🔄 Progress Simulation */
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

  /* 📤 Submit Resume */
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
      const res = await axios.post(
        "http://localhost:5000/api/ats",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setResult(res.data.analysis);
      setProgress(100);
    } catch (err) {
      alert("ATS analysis failed");
    } finally {
      setLoading(false);
      setFile(null);
    }
  };

  /* 🧠 Format Gemini Output */
  const formatOutput = (text) => {
    return text
      .replace(/\*\*/g, "") // remove **
      .split("\n")
      .filter(line => line.trim() !== "");
  };

  return (
    <div className="min-h-screen bg-black text-white px-6 py-12">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <h2 className="text-4xl font-bold mb-2">ATS Resume Checker</h2>
        <p className="text-gray-400 mb-10 max-w-2xl">
          Upload your resume and receive an AI-powered Applicant Tracking System
          evaluation with actionable improvement suggestions.
        </p>

        {/* Upload Card */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-8">
          <h3 className="text-lg font-semibold mb-4">Upload Resume</h3>

          <label className="block border-2 border-dashed border-gray-700 rounded-lg p-6 text-center cursor-pointer hover:border-gray-500 transition">
            <input
              type="file"
              accept=".pdf,.docx"
              className="hidden"
              onChange={(e) => setFile(e.target.files[0])}
            />
            <p className="text-gray-400">
              {file ? file.name : "Click to upload PDF or DOCX"}
            </p>
          </label>

          <button
            onClick={submitResume}
            disabled={loading}
            className="mt-6 bg-white text-black px-6 py-2 rounded font-semibold disabled:opacity-50"
          >
            {loading ? "Analyzing Resume..." : "Analyze Resume"}
          </button>
        </div>

        {/* Analysis Progress */}
        {loading && (
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-8">
            <p className="text-sm text-gray-400 mb-2">
              {analysisSteps[stepIndex]}
            </p>

            <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
              <div
                className="bg-white h-2 transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            <p className="text-xs text-gray-500 mt-2">
              {progress}% completed
            </p>
          </div>
        )}

        {/* Result */}
        {result && (
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
            <h3 className="text-2xl font-bold mb-6">ATS Analysis Report</h3>

            <div className="space-y-4">
              {formatOutput(result).map((line, index) => (
                <div
                  key={index}
                  className="bg-black border border-gray-800 rounded-lg p-4 text-gray-300"
                >
                  {line}
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
