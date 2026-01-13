import React, { useEffect, useState } from "react";
import axios from "axios";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Admin() {
  const [jobs, setJobs] = useState([]);
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [description, setDescription] = useState("");
  const [link, setLink] = useState("");

  const navigate = useNavigate();

  const fetchJobs = () => {
    axios.get("http://localhost:5000/api/jobs")
      .then(res => setJobs(res.data));
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const addJob = async () => {
    if (!title || !company || !description || !link) {
      alert("Fill all fields");
      return;
    }

    await axios.post("http://localhost:5000/api/jobs", {
      title,
      company,
      description,
      link
    });

    setTitle("");
    setCompany("");
    setDescription("");
    setLink("");
    fetchJobs();
  };

  const deleteJob = async (id) => {
    await axios.delete(`http://localhost:5000/api/jobs/${id}`);
    fetchJobs();
  };

  const logout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <div className="p-10">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Admin Panel</h2>
        <button
          onClick={logout}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      {/* Add Job */}
      <div className="border p-4 mb-8">
        <input
          className="border p-2 w-full mb-2"
          placeholder="Job Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <input
          className="border p-2 w-full mb-2"
          placeholder="Company"
          value={company}
          onChange={e => setCompany(e.target.value)}
        />
        <textarea
          className="border p-2 w-full mb-2"
          placeholder="Job Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />
        <input
          className="border p-2 w-full mb-2"
          placeholder="Apply Link"
          value={link}
          onChange={e => setLink(e.target.value)}
        />
        <button
          onClick={addJob}
          className="bg-black text-white px-4 py-2"
        >
          Add Job
        </button>
      </div>

      {/* Job List */}
      <h3 className="text-xl font-bold mb-4">Posted Jobs</h3>

      {jobs.map(job => (
        <div key={job.id} className="border p-4 mb-3">
          <h4 className="font-bold">{job.title}</h4>
          <p className="text-sm">{job.company}</p>
          <p className="text-gray-600 my-2">{job.description}</p>
          <a href={job.link} target="_blank" className="text-blue-600">
            Apply
          </a>
          <br />
          <button
            onClick={() => deleteJob(job.id)}
            className="mt-2 bg-red-500 text-white px-3 py-1"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
