import React, { useEffect, useState } from "react";
import { Link } from "react-scroll";
import sapi from "../assets/img/sapii.png";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate("/login");
  };

  const handlePelajari = () => {
    navigate("/admin/blog");
  };
  const [data, setData] = useState([]);

  return (
    <section className="relative bg-green-600 text-white pt-24 md:pt-48">
      <div className="container mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-poppins font-semibold mb-4">
          Tebar Kebaikan di Hari Raya Qurban
        </h1>
        <p className="text-lg md:text-xl font-poppins mb-8 max-w-2xl mx-auto text-gray-100">
          Wujudkan Qurban terbaikmu bersama{" "}
          <span className="font-bold">Qurbanify</span> — mudah, amanah, dan
          tepat sasaran.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            to="/login"
            onClick={handleLoginClick}
            className="bg-white cursor-pointer text-green-600 font-semibold font-poppins px-6 py-3 rounded-full shadow hover:bg-gray-100 transition"
          >
            Pesan Sekarang
          </Link>
          <Link
            to="/admin/blog"
            className="border cursor-pointer border-white font-semibold font-poppins px-6 py-3 rounded-full hover:bg-white hover:text-green-600 transition"
          >
            Pelajari Lebih Lanjut
          </Link>
        </div>
      </div>

      {/* Sapi image */}
      <div className="absolute bottom-0 right-6 md:right-16 z-10">
        <img
          src={sapi}
          alt="Sapi Qurban"
          className="w-52 md:w-72 animate-float"
        />
      </div>

      {/* SVG Wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-[80px]"
        >
          <path
            d="M0,0 C300,100 900,0 1200,100 L1200,120 L0,120 Z"
            fill="#ffffff"
          ></path>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
