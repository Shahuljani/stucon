import React from "react";
import logo from "../assets/logo.png"; // ✅ ADD LOGO IMPORT

export default function Home() {
  return (
    <div className="bg-black text-white overflow-hidden">

      {/* ================= LOGO MARQUEE (PAGE ENTRANCE) ================= */}
      <section className="relative w-full h-20 border-b border-gray-800 overflow-hidden">
        <div className="absolute inset-0 flex marquee">
          <LogoTrack />
          <LogoTrack />
        </div>
      </section>

      {/* ================= HERO ================= */}
      <section className="min-h-screen flex flex-col justify-center items-center px-6 text-center">
        
        {/* LOGO + TITLE */}
        <div className="flex items-center gap-4">
          <img
            src={logo}
            alt="StuCon Logo"
            className="h-14 w-auto object-contain"
          />
        </div>

        <p className="mt-6 text-xl md:text-2xl text-gray-400 max-w-3xl">
          StuCon is a centralized student career and opportunity platform built
          to deliver verified job updates, academic tools, and future-ready
          placement utilities through a clean and modern experience.
        </p>

        <div className="mt-10 flex gap-4 flex-col sm:flex-row">
          <button className="px-8 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition">
            Explore Job Updates
          </button>
          <button className="px-8 py-3 border border-gray-700 rounded-lg hover:bg-gray-900 transition">
            Learn More
          </button>
        </div>
      </section>

      {/* ================= VALUE SECTION ================= */}
      <section className="py-24 max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center">
          A Smarter Way to Prepare for Careers
        </h2>

        <p className="mt-6 text-center text-gray-400 max-w-3xl mx-auto">
          StuCon removes noise from job searching and academic preparation by
          providing a single trusted platform for students to stay informed and
          prepared.
        </p>

        <div className="mt-16 grid md:grid-cols-3 gap-10">
          <Card
            title="Verified Job Opportunities"
            desc="Job and internship updates curated and managed by an authorized admin."
          />
          <Card
            title="Academic Utility Tools"
            desc="Accurate CGPA to percentage conversion for applications and resumes."
          />
          <Card
            title="ATS Resume Analysis"
            desc="Upcoming AI-based resume evaluation to improve shortlisting chances."
          />
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center">
            How StuCon Helps Students
          </h2>

          <div className="mt-16 grid md:grid-cols-4 gap-10 text-gray-400">
            <Step num="01" text="Access the platform without complex onboarding." />
            <Step num="02" text="Browse verified job and internship listings." />
            <Step num="03" text="Use academic and resume preparation tools." />
            <Step num="04" text="Apply confidently with clarity and direction." />
          </div>
        </div>
      </section>

      {/* ================= FUTURE ================= */}
      <section className="py-24 text-center">
        <h2 className="text-4xl font-bold">
          Built for Future Expansion
        </h2>

        <p className="mt-6 text-gray-400 max-w-3xl mx-auto">
          StuCon is designed to scale with personalized job alerts, AI career
          insights, and advanced placement analytics as future upgrades.
        </p>
      </section>

      {/* ================= CSS ================= */}
      <style>
        {`
          /* MARQUEE */
          .marquee {
            width: 200%;
            display: flex;
            animation: marquee 25s linear infinite;
            will-change: transform;
          }

          @keyframes marquee {
            from {
              transform: translate3d(0, 0, 0);
            }
            to {
              transform: translate3d(-50%, 0, 0);
            }
          }

          .logo-track {
            width: 50%;
            display: flex;
            align-items: center;
            justify-content: space-around;
          }

          .logo-track img {
            height: 32px;
            flex-shrink: 0;
          }
        `}
      </style>

    </div>
  );
}

/* ================= COMPONENTS ================= */

function LogoTrack() {
  return (
    <div className="logo-track">
      <img src="https://img.icons8.com/?size=100&id=17949&format=png&color=000000" alt="Google" />
      <img src="https://img.icons8.com/?size=100&id=L4fVTj2H2Fcl&format=png&color=000000" alt="Amazon" />
      <img src="https://img.icons8.com/?size=100&id=22989&format=png&color=000000" alt="Microsoft" />
      <img src="https://cdn.simpleicons.org/accenture" alt="Accenture" />
      <img src="https://cdn.simpleicons.org/tcs" alt="TCS" />
      <img src="https://cdn.simpleicons.org/infosys" alt="Infosys" />
      <img src="https://cdn.simpleicons.org/wipro" alt="Wipro" />
    </div>
  );
}

function Card({ title, desc }) {
  return (
    <div className="bg-[#0f0f0f] p-8 rounded-xl border border-gray-800">
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-gray-400">{desc}</p>
    </div>
  );
}

function Step({ num, text }) {
  return (
    <div>
      <div className="text-white font-bold text-lg mb-2">{num}</div>
      <p>{text}</p>
    </div>
  );
}
