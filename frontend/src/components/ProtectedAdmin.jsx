import React from "react";
import { auth } from "../firebase";
import { Navigate } from "react-router-dom";

export default function ProtectedAdmin({ children }) {
  const user = auth.currentUser;

  // 🔒 DOUBLE SECURITY
  if (!user || user.email !== "mrsjcreations1@gmail.com") {
    return <Navigate to="/login" replace />;
  }

  return children;
}
