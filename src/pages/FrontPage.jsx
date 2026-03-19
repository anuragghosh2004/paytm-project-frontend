// PaytmFrontPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export const PaytmFrontPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-blue-100 to-white">
      {/* Header */}
      <div className="w-full flex justify-between items-center px-6 py-4 bg-white shadow-md fixed top-0">
        <h1 className="text-2xl font-bold text-blue-600">Paytm</h1>
        <div className="space-x-4">
          <button
            onClick={() => navigate("/signin")}
            className="px-5 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
          >
            Sign In
          </button>
          <button
            onClick={() => navigate("/signup")}
            className="px-5 py-2 rounded-xl border-2 border-blue-600 text-blue-600 font-semibold hover:bg-blue-600 hover:text-white transition"
          >
            Sign Up
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="flex flex-col items-center text-center mt-32 px-6">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          Welcome to Paytm
        </h2>
        <p className="text-lg text-gray-600 mb-8 max-w-xl">
          Recharge your mobile, pay bills, book tickets and do a lot more with
          India’s most trusted payments app.
        </p>
        <button
          onClick={() => navigate("/signup")}
          className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold text-lg shadow-md hover:bg-blue-700 transition"
        >
          Get Started
        </button>
      </div>

      {/* Footer */}
      <div className="absolute bottom-4 text-gray-500 text-sm">
        © {new Date().getFullYear()} Paytm Clone. All rights reserved.
      </div>
    </div>
  );
};
