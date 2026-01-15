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

      // ✅ ONLY THIS EMAIL ALLOWED - Logic Preserved
      if (email === "mrsjcreations1@gmail.com") {
        navigate("/admin"); 
      } else {
        alert("Access Denied: You are not Admin");
        await signOut(auth); 
      }
    } catch (error) {
      console.error(error);
      alert(error.code || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020202] text-white flex flex-col items-center justify-center px-6 relative overflow-hidden">
      
      {/* BACKGROUND DECOR (3D DEPTH) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-96 bg-blue-500/5 blur-[120px] pointer-events-none rounded-full" />
      
      <div className="w-full max-w-md relative z-10">
        
        {/* TOP STATUS BAR */}
        <div className="flex items-center justify-between px-2 mb-4 text-[10px] font-mono tracking-widest text-white/20 uppercase">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            Encrypted Session
          </div>
          <div>v.1.1.0_AUTH</div>
        </div>

        {/* MAIN TERMINAL CARD */}
        <div className="bg-black/40 backdrop-blur-2xl border border-white/5 rounded-[2rem] p-10 shadow-2xl relative">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
          
          {/* HEADER */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/[0.03] border border-white/10 mb-6 group transition-all duration-500">
               <svg className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
               </svg>
            </div>
            <h2 className="text-3xl font-black tracking-tighter mb-2 uppercase">
              Admin <span className="text-gray-500">Access</span>
            </h2>
            <p className="text-[11px] text-gray-500 font-medium uppercase tracking-[0.2em]">
              Authorized Personnel Only
            </p>
          </div>

          {/* LOGIN BUTTON */}
          <button
            onClick={login}
            disabled={loading}
            className={`group relative w-full overflow-hidden py-4 rounded-xl font-bold tracking-widest uppercase text-xs transition-all duration-500 flex items-center justify-center gap-3
              ${loading ? "bg-white/5 text-gray-500 cursor-not-allowed" : "bg-white text-black hover:scale-[1.02] active:scale-95 shadow-[0_10px_30px_rgba(255,255,255,0.1)]"}
            `}
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin"></div>
            ) : (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.9 3.47-2.16 4.64-1.26 1.17-3.08 1.93-5.68 1.93-4.63 0-8.47-3.75-8.47-8.47s3.84-8.47 8.47-8.47c2.51 0 4.38.99 5.74 2.29l2.42-2.42C18.66 1.76 15.82 0 12.48 0 5.59 0 0 5.59 0 12.48s5.59 12.48 12.48 12.48c3.75 0 6.58-1.23 8.77-3.52 2.29-2.29 2.99-5.46 2.99-8.08 0-.82-.07-1.42-.19-2.44h-11.57z"/>
              </svg>
            )}
            {loading ? "Authenticating..." : "Login with Google"}
          </button>

          {/* INFO SECTION */}
          <div className="mt-12">
            <div className="h-[1px] w-full bg-white/5 mb-8"></div>
            
            <div className="space-y-4 text-center">
              <p className="text-[10px] uppercase tracking-widest text-gray-600">
                Support Protocol
              </p>
              <p className="text-sm text-gray-400 font-light">
                Credentials missing? Contact:
              </p>
              <p className="text-sm font-bold text-white tracking-wide">
                team.atxai@gmail.com
              </p>

              {/* TOGGLE EXAMPLE */}
              <button
                onClick={() => setShowExample(!showExample)}
                className="mt-6 flex items-center justify-center gap-2 mx-auto text-[10px] uppercase tracking-widest text-blue-400/70 hover:text-blue-300 transition-colors"
              >
                <svg className={`w-3 h-3 transition-transform ${showExample ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7" strokeWidth="3"></path></svg>
                {showExample ? "Minimize Request Info" : "View Access Protocol"}
              </button>
            </div>
          </div>
        </div>

        {/* EMAIL EXAMPLE (MODAL-LIKE OVERLAY) */}
        {showExample && (
          <div className="mt-4 bg-[#080808] border border-blue-500/20 rounded-2xl p-6 text-xs text-gray-400 animate-in slide-in-from-top-4 fade-in duration-500 shadow-2xl">
            <div className="flex items-center gap-2 mb-4 text-blue-500 font-bold uppercase tracking-widest text-[9px]">
               <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path></svg>
               Request Template
            </div>
            <div className="space-y-3 font-mono text-[11px] bg-black/50 p-4 rounded-xl border border-white/5">
              <p><span className="text-gray-600">RE:</span> Request for StuCon Admin Access</p>
              <div className="h-[1px] bg-white/5"></div>
              <p className="leading-relaxed">
                Hello ATX AI Team,<br/><br/>
                I am requesting admin access to the StuCon platform. 
                Please initiate verification for [Full Name].
              </p>
            </div>
          </div>
        )}

        {/* FOOTER ATTRIBUTION */}
        <div className="mt-10 text-center">
            <p className="text-[10px] uppercase tracking-[0.4em] text-white/10">
                Powered by ATX AI Systems
            </p>
        </div>

      </div>
    </div>
  );
}