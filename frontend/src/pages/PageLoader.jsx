import React from "react";

export default function PageLoader() {
  return (
    <div className="fixed inset-0 z-[9999] bg-black flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-gray-700 border-t-white rounded-full animate-spin"></div>
        <p className="text-gray-400 text-sm tracking-wide">
          Loading page...
        </p>
      </div>
    </div>
  );
}
