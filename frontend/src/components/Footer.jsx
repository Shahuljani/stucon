import React from "react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-10 grid gap-8 md:grid-cols-3">

        {/* PLATFORM INFO */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-3">
            StuCon
          </h3>
          <p className="text-sm leading-relaxed">
            StuCon is a student-focused career and opportunity platform designed
            to help students stay informed about job opportunities, calculate
            academic scores, and prepare for placements using reliable tools.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-3">
            Platform
          </h3>
          <ul className="space-y-2 text-sm">
            <li>Job Opportunities</li>
            <li>CGPA to Percentage Calculator</li>
            <li>ATS Resume Checker (Upcoming)</li>
            <li>Admin Management</li>
          </ul>
        </div>

        {/* TECH & CREDIT */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-3">
            About This Site
          </h3>
          <p className="text-sm leading-relaxed">
            Built using modern web technologies with a focus on performance,
            clarity, and user experience.
          </p>
          <p className="text-sm mt-3 text-gray-500">
            This site is developed by <span className="text-gray-300 font-medium">ATX AI</span>
          </p>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-gray-800 text-center py-4 text-sm text-gray-500">
        © 2026 StuCon. All rights reserved.
      </div>
    </footer>
  );
}
