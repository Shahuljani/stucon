import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-black border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* LOGO */}
        <Link to="/" className="flex items-center">
          <img
            src={logo}
            alt="StuCon Logo"
            className="h-8 w-auto object-contain"
          />
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-300">
          <Link className="hover:text-white transition" to="/">Home</Link>
          <Link className="hover:text-white transition" to="/jobs">Jobs</Link>
          <Link className="hover:text-white transition" to="/ats">ATS</Link>
          <Link className="hover:text-white transition" to="/cgpa">CGPA</Link>
          <Link className="hover:text-white transition" to="/image-compress">Image Compress</Link>
          <Link className="hover:text-white transition" to="/convert">Convert</Link>
          <Link className="hover:text-white transition" to="/remove-bg">Remove Background</Link>
          <Link
            to="/admin"
            className="px-4 py-2 border border-gray-700 rounded-lg hover:bg-gray-900 transition"
          >
            Admin
          </Link>
        </nav>

        {/* HAMBURGER */}
        <button
          className="md:hidden flex flex-col gap-1.5"
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
        >
          <span className={`w-6 h-0.5 bg-white transition ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`w-6 h-0.5 bg-white transition ${open ? "opacity-0" : ""}`} />
          <span className={`w-6 h-0.5 bg-white transition ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-80" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col px-6 pb-6 pt-4 space-y-4 text-gray-300 bg-black">
          <Link onClick={() => setOpen(false)} to="/jobs">Jobs</Link>
          <Link onClick={() => setOpen(false)} to="/ats">ATS</Link>
          <Link onClick={() => setOpen(false)} to="/cgpa">CGPA</Link>
          <Link onClick={() => setOpen(false)} to="/image-compress">Image Compress</Link>
          <Link onClick={() => setOpen(false)} to="/convert">Convert</Link>
          <Link onClick={() => setOpen(false)} to="/remove-bg">Remove Background</Link>
          <Link
            onClick={() => setOpen(false)}
            to="/admin"
            className="mt-2 px-4 py-2 border border-gray-700 rounded-lg text-center"
          >
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
