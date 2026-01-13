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
    <div className="min-h-screen bg-black text-white px-6 py-10">
      <div className="max-w-4xl mx-auto">

        <h2 className="text-3xl font-bold mb-8">
          Job Updates
        </h2>

        {jobs.map(job => (
          <div
            key={job.id}
            className="border border-gray-800 rounded-xl p-6 mb-6 bg-[#0f0f0f]"
          >
            {/* TOP ROW */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h3 className="text-lg font-semibold">
                  {job.title}
                </h3>
                <p className="text-sm text-gray-400">
                  {job.company}
                </p>
              </div>

              <a
                href={job.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm px-4 py-2 border border-gray-700 rounded-lg hover:bg-gray-900 transition w-fit"
              >
                Apply Now
              </a>
            </div>

            {/* DROPDOWN TOGGLE */}
            <button
              onClick={() => setOpenId(openId === job.id ? null : job.id)}
              className="mt-4 text-sm text-gray-300 hover:text-white transition"
            >
              {openId === job.id ? "Hide Description" : "View Description"}
            </button>

            {/* DESCRIPTION */}
            {openId === job.id && (
              <p className="mt-4 text-sm text-gray-400 leading-relaxed">
                {job.description}
              </p>
            )}
          </div>
        ))}

      </div>
    </div>
  );
}
