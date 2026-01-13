import React, { useState } from "react";
import { signInWithPopup, signOut } from "firebase/auth";
import { auth, provider } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [showExample, setShowExample] = useState(false);
  const navigate = useNavigate();

  const login = async () => {
    if (loading) return;
    setLoading(true);

    try {
      const result = await signInWithPopup(auth, provider);
      const email = result.user.email;

      // ✅ ONLY THIS EMAIL ALLOWED
      if (email === "mrsjcreations1@gmail.com") {
        navigate("/admin"); // redirect to admin
      } else {
        alert("Access Denied: You are not Admin");
        await signOut(auth); // logout immediately
      }
    } catch (error) {
      console.error(error);
      alert(error.code || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-[#0f0f0f] border border-gray-800 rounded-xl p-8">

        {/* TITLE */}
        <h2 className="text-2xl font-bold mb-2">
          Admin Login
        </h2>

        <p className="text-sm text-gray-400 mb-6">
          This section is restricted to authorized administrators only.
        </p>

        {/* LOGIN BUTTON */}
        <button
          onClick={login}
          disabled={loading}
          className="w-full bg-white text-black font-semibold py-3 rounded-lg hover:bg-gray-200 transition disabled:opacity-50"
        >
          {loading ? "Signing in..." : "Login with Google"}
        </button>

        {/* INFO SECTION */}
        <div className="mt-8 text-sm text-gray-400 leading-relaxed">
          <p>
            If you need admin access, please contact the platform team at:
          </p>

          <p className="mt-1 text-gray-300 font-medium">
            team.atxai@gmail.com
          </p>

          {/* TOGGLE EXAMPLE */}
          <button
            onClick={() => setShowExample(!showExample)}
            className="mt-4 text-sm text-gray-300 hover:text-white underline"
          >
            {showExample ? "Hide email example" : "How to request admin access"}
          </button>

          {/* EMAIL EXAMPLE */}
          {showExample && (
            <div className="mt-4 bg-black border border-gray-700 rounded-lg p-4 text-xs text-gray-300">
              <p className="mb-2 font-medium text-gray-200">
                Sample Email Format:
              </p>
              <p>
                <strong>To:</strong> team.atxai@gmail.com
              </p>
              <p>
                <strong>Subject:</strong> Request for StuCon Admin Access
              </p>
              <p className="mt-2">
                Hello ATX AI Team,
                <br /><br />
                I am requesting admin access to the StuCon platform.
                Please let me know if any verification is required from my side.
                <br /><br />
                Regards,<br />
                [Your Name]
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
