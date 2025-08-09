// src/pages/TrackingAqiqahPage.jsx
import logo from "../assets/img/logo.jpg";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function TrackingAqiqahPage() {
  const { pemesananId } = useParams();
  const navigate = useNavigate();
  const [tracking, setTracking] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:8000/api/tracking-aqiqah/pemesanan/${pemesananId}`)
      .then((res) => setTracking(res.data))
      .catch((err) => console.error(err));
  }, [pemesananId]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white p-4">
      <img src={logo} alt="Logo" className="w-16 h-16 mb-2" />
      <h2 className="text-lg text-gray-600 mb-6">
        Status: <span className="text-green-600 font-semibold">OnGoing</span>
      </h2>

      <div className="bg-white px-6 py-4 rounded-xl shadow-md w-full max-w-md border relative">
        <div className="absolute left-[22px] top-0 bottom-0 w-0.5 bg-gray-200 z-0"></div>

        {tracking.map((item, index) => (
          <div key={index} className="relative flex items-start mb-6 z-10">
            {/* Bullet */}
            <div className="flex flex-col items-center mr-4 z-10">
              <div
                className={`w-4 h-4 rounded-full ${
                  index === tracking.length - 1
                    ? "bg-green-500"
                    : "bg-white border-2 border-gray-400"
                }`}
              />
            </div>

            {/* Content */}
            <div>
              <p className="text-sm font-semibold">
                {new Date(item.waktu).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}{" "}
                <span className="text-gray-500 text-xs ml-2">
                  {new Date(item.waktu).toLocaleDateString("id-ID", {
                    day: "2-digit",
                    month: "short",
                  })}
                </span>
              </p>
              <p className="font-medium text-gray-800">{item.status}</p>
            </div>
          </div>
        ))}
      </div>

      <button
        className="text-green-600 mt-4 font-medium hover:underline"
        onClick={() => navigate("/")}
      >
        Back to Home
      </button>
    </div>
  );
}
