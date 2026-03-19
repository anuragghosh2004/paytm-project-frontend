// FailedTransaction.jsx
import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";


export const FailedTransaction = () => {
  const navigate = useNavigate();
  const [searchParams]=useSearchParams();

const msgg= searchParams.get("message");
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-red-50">
      {/* Card */}
      <div className="bg-white shadow-lg rounded-2xl p-8 text-center max-w-sm">
        {/* Icon */}
        <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 rounded-full bg-red-100">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-12 h-12 text-red-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>

        {/* Text */}
        <h1 className="text-2xl font-bold text-red-600 mb-2">
          Transaction Failed
        </h1>
        <p className="text-gray-600 mb-6">
          Your payment could not be completed. Please try again.
         
        </p>
        <div>{msgg}</div>

        {/* Try Again Button */}
        <button
          onClick={() => navigate("/dashboard")}
          className="w-full py-3 bg-red-600 text-white font-semibold rounded-xl hover:bg-red-700 transition shadow-md"
        >
          Try Again
        </button>
      </div>
    </div>
  );
};
