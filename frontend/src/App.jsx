import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { auth } from "./firebase";

import Header from "./components/Header";
import Footer from "./components/Footer";
import ProtectedAdmin from "./components/ProtectedAdmin";
import ImageCompress from "./pages/ImageCompress";
import PageLoader from "./components/PageLoader";
import RemoveBg from "./pages/RemoveBg";
import Convert from "./pages/Convert";
import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import ATS from "./pages/ATS";
import CGPA from "./pages/CGPA";
import Admin from "./pages/Admin";
import Login from "./pages/Login";

/* 🔄 Loader wrapper to detect route changes */
function LoaderWrapper({ children }) {
  const location = useLocation();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 600); // loader duration (ms)

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <>
      {loading && <PageLoader />}
      {children}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LoaderWrapper>
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/ats" element={<ATS />} />
          <Route path="/cgpa" element={<CGPA />} />
          <Route path="/image-compress" element={<ImageCompress />} />
          <Route path="/convert" element={<Convert />} />
          <Route path="/remove-bg" element={<RemoveBg />} />
          <Route
            path="/login"
            element={
              auth.currentUser?.email === "mrsjcreations1@gmail.com"
                ? <Admin />
                : <Login />
            }
          />

          <Route
            path="/admin"
            element={
              <ProtectedAdmin>
                <Admin />
              </ProtectedAdmin>
            }
          />
        </Routes>

        <Footer />
      </LoaderWrapper>
    </BrowserRouter>
  );
}
