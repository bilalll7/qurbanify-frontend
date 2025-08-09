import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // ⬅️ INI WAJIB
import axios from "axios";
import kambing from "../assets/img/kambinggg.png";
import sapi from "../assets/img/sapiaqiqah.png";
import PesanButton from "../components/PesanButton";

const AqiqahSection = () => {
  const navigate = useNavigate();
  const [packages, setPackages] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    whatsapp: "",
    email: "",
  });

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/aqiqahs")
      .then((res) => {
        const data = res.data.map((item) => ({
          id: item.id,
          nama_paket: item.nama_paket,
          harga: item.harga,
          deskripsi: (() => {
            try {
              const parsed = JSON.parse(item.deskripsi);
              if (Array.isArray(parsed)) return parsed;
              if (typeof parsed === "string") return [parsed];
              return [];
            } catch {
              return typeof item.deskripsi === "string"
                ? item.deskripsi
                    .split(/[,;•\n]+/)
                    .map((d) => d.trim())
                    .filter(Boolean)
                : [];
            }
          })(),
          gambar: item.gambar || kambing,
        }));

        setPackages(data);
      })
      .catch((err) => {
        console.error("Gagal fetch paket aqiqah:", err);
      });
  }, []);

  const handleOrderClick = (pkg) => {
    setSelectedPackage(pkg);
    setShowModal(true);
  };

  return (
    <div
      id="aqiqah"
      className="py-20 px-6 bg-gray-100 font-poppins relative z-0"
    >
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-coklat mb-4">
          Layanan Aqiqah
        </h1>
        <p className="text-center text-gray-600 mb-12">
          Pelayanan terbaik untuk momen aqiqah buah hati Anda.
        </p>

        {/* Gambar Background */}
        <div className="absolute bottom-15 right-6 md:right-6 z-10">
          <img
            src={kambing}
            alt="Kambing Qurban"
            className="w-60 md:w-60 animate-float"
          />
        </div>
        <div className="absolute bottom-1 left-6 md:left-6 z-10">
          <img
            src={sapi}
            alt="Sapi Aqiqah"
            className="w-60 md:w-60 animate-float"
          />
        </div>

        {/* Kartu Paket */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-10">
          {packages.map((item, index) => (
            <div
              key={index}
              className="bg-[#fdfaf6] rounded-2xl p-5 shadow-md hover:shadow-lg transition duration-300 flex flex-col justify-between min-h-[440px]"
            >
              <div className="w-full h-40 flex justify-center items-center overflow-hidden rounded-xl bg-white mb-4">
                <img
                  src={item.gambar}
                  alt={`Gambar ${item.nama_paket}`}
                  className="object-contain h-full transition duration-300 hover:scale-105"
                />
              </div>

              <div className="flex-1">
                <h3 className="text-xl font-semibold text-[#685634] mb-1 text-center">
                  {item.nama_paket}
                </h3>

                <p className="text-lg font-bold text-gray-800 mb-3 text-center">
                  Rp. {Number(item.harga).toLocaleString("id-ID")}
                </p>

                {item.deskripsi.length > 0 ? (
                  <ul className="text-sm text-gray-700 list-disc list-inside space-y-1 text-left">
                    {item.deskripsi.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-gray-400 italic text-left">
                    Tidak ada deskripsi
                  </p>
                )}
              </div>

              <PesanButton
                className="mt-6 w-full bg-[#685634] text-white py-2 rounded-lg font-semibold hover:bg-[#4e412b] transition"
                onClick={() => handleOrderClick(item)}
              />
            </div>
          ))}
        </div>
      </div>

      {showModal && selectedPackage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md relative">
            {/* Tombol Close */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-4 text-gray-500 hover:text-black text-2xl"
            >
              ✕
            </button>

            {/* Judul Paket */}
            <h2 className="text-2xl font-bold text-center text-coklat font-poppins mb-4">
              {selectedPackage.nama_paket}
            </h2>

            {/* Gambar */}
            <div className="w-full h-48 rounded-xl overflow-hidden bg-gray-100 mb-4 flex items-center justify-center">
              <img
                src={selectedPackage.gambar}
                alt={selectedPackage.nama_paket}
                className="object-contain h-full transition duration-300"
              />
            </div>

            {/* Deskripsi Paket */}
            <p className="text-sm text-gray-700 text-center mb-4 font-poppins">
              {Array.isArray(selectedPackage.deskripsi)
                ? selectedPackage.deskripsi.join(", ")
                : selectedPackage.deskripsi}
            </p>

            <button
              onClick={() =>
                navigate(`../pembayaran-aqiqah?aqiqah=${selectedPackage.id}`)
              }
              type="submit"
              className="w-full bg-[#685634] text-white font-semibold py-2 rounded-full hover:bg-[#4e412b] transition"
            >
              Lanjut ke Pembayaran
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AqiqahSection;
