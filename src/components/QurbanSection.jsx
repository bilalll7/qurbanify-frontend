import React, { useState, useEffect } from "react";
import kambing from "../assets/img/kambing.png";
import sapi from "../assets/img/sapi-2.png";
import axios from "axios";
import PesanButton from "../components/PesanButton";
import { useNavigate } from "react-router-dom";

const QurbanSection = () => {
  const [packages, setPackages] = useState([]);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    whatsapp: "",
    email: "",
  });

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/qurbans")
      .then((res) => {
        const data = res.data.map((item) => ({
          id: item.id, // ✅ tambahkan ini
          nama_paket: item.nama_paket,
          harga: `Rp. ${Number(item.harga).toLocaleString("id-ID")}`,
          deskripsi: Array.isArray(item.deskripsi)
            ? item.deskripsi
            : (() => {
                try {
                  const parsed = JSON.parse(item.deskripsi);
                  return Array.isArray(parsed)
                    ? parsed
                    : typeof parsed === "string"
                    ? [parsed]
                    : [];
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
        console.error("Gagal fetch paket qurban:", err);
      });
  }, []);

  const handleOrderClick = (paket) => {
    setSelectedPackage(paket); // simpan detailnya
    setShowModal(true); // munculkan popup
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Pesanan Dikirim:", { ...formData, paket: selectedPackage });
    setShowModal(false);
    setFormData({ name: "", whatsapp: "", email: "" });
    alert("Pesanan berhasil dikirim!");
  };
  const handleOpenPopup = () => {
    // bisa juga isi logika lain sebelum show popup
    setShowPopup(true);
  };
  return (
    <section id="qurban" className="bg-white py-24 px-6 mt-24 relative">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-poppins text-green-700 mb-4">
          Pilihan Paket Qurban
        </h2>
        <p className="text-gray-600 font-poppins mb-12 max-w-xl mx-auto">
          Pilih paket qurban terbaik sesuai kebutuhan Anda.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {packages.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition relative"
            >
              <div className="w-full h-32 flex justify-center items-center overflow-hidden rounded-xl mb-4 bg-white">
                <img
                  src={item.gambar}
                  alt={`Gambar ${item.nama_paket}`}
                  className="object-contain h-full transition duration-300 hover:scale-105"
                />
              </div>

              <h3 className="text-xl font-semibold text-green-700 mb-2 font-poppins">
                {item.nama_paket}
              </h3>

              <p className="text-lg font-bold text-gray-800 mb-4 font-poppins">
                {item.harga.toLocaleString("id-ID")}
              </p>

              {item.deskripsi.length > 0 ? (
                <ul className="text-sm text-gray-700 font-poppins list-disc list-inside space-y-1 text-left">
                  {item.deskripsi.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-400 italic">
                  Tidak ada deskripsi
                </p>
              )}

              <PesanButton
                className="mt-6 w-full bg-green-600 text-white py-2 rounded-lg font-semibold font-poppins hover:bg-green-700 transition"
                onClick={() => handleOrderClick(item)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Gambar dekorasi */}
      <div className="absolute top-10 left-6 md:left-6 z-10">
        <img
          src={kambing}
          alt="Kambing Qurban"
          className="w-40 md:w-60 animate-float"
        />
      </div>
      <div className="absolute bottom-0 right-6 md:right-0 z-10">
        <img
          src={sapi}
          alt="Sapi Qurban"
          className="w-40 md:w-60 animate-float"
        />
      </div>

      {/* Modal Pemesanan */}
      {showModal && selectedPackage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl relative">
            {/* Tombol Close */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-gray-600 hover:text-black text-xl"
            >
              ✕
            </button>

            {/* Judul */}
            <h2 className="text-2xl font-bold mb-4 font-poppins text-center text-coklat">
              {selectedPackage.nama_paket}
            </h2>

            {/* Gambar */}
            <img
              src={selectedPackage.gambar}
              alt={selectedPackage.nama_paket}
              className="w-full rounded-lg mb-4 shadow"
            />

            {/* Deskripsi yang dirapikan */}
            <div className="text-gray-700 mb-4 text-sm leading-relaxed space-y-2">
              {String(selectedPackage.deskripsi)
                .split("\n")
                .map((line, index) => (
                  <p key={index}>{line.trim()}</p>
                ))}
            </div>

            {/* Harga */}
            <div className="text-xl font-bold text-green-600 mb-4 text-center">
              {selectedPackage.harga}
            </div>

            {/* Tombol */}
            <button
              onClick={() =>
                navigate(`../pembayaran?qurban=${selectedPackage.id}`)
              }
              className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold font-poppins hover:bg-green-700 transition"
            >
              Lanjut ke Pembayaran
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default QurbanSection;
