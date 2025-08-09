import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import SpinnerHijau from "../components/SpinnerHijau";

export default function PemesananAqiqahPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get("order_id");
  const [showModal, setShowModal] = useState(false);

  const [pemesanan, setPemesanan] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/pemesanan/terakhir", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        setPemesanan(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <SpinnerHijau />;
  if (!pemesanan)
    return (
      <p className="text-center mt-10 text-red-500">
        Data pemesanan tidak ditemukan.
      </p>
    );

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl bg-white border border-gray-200 shadow-lg rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-coklat text-center mb-8">
          Detail Pemesanan Aqiqah
        </h1>

        <div className="space-y-5 text-sm sm:text-base">
          <DetailItem label="Order ID" value={pemesanan.order_id} />
          <DetailItem label="Nama" value={pemesanan.nama} />
          <DetailItem label="WhatsApp" value={pemesanan.whatsapp} />
          <DetailItem
            label="Harga"
            value={`Rp${pemesanan.harga.toLocaleString()}`}
            className="text-green-600 font-semibold"
          />
          <DetailItem label="Tanggal Qurban" value={pemesanan.tanggal_qurban} />
          <DetailItem
            label="Status"
            value={pemesanan.status}
            badgeColor={
              pemesanan.status === "Selesai" ? "bg-green-500" : "bg-yellow-500"
            }
          />
          <DetailItem
            label="Waktu Pesan"
            value={new Date(pemesanan.created_at).toLocaleString()}
          />
        </div>

        <div className="mt-6 flex gap-4 flex-wrap justify-center">
          <button
            onClick={() => navigate(`/tracking-aqiqah/${pemesanan.id}`)}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-full transition"
          >
            Lihat Tracking Pesanan
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium rounded-md shadow transition duration-200"
          >
            📍 Lihat Lokasi Aqiqah
          </button>

          <a
            href={`http://localhost:8000/api/pemesanan/${pemesanan.id}/download-struk`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md shadow transition duration-200"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1M12 12v9m0 0l-3-3m3 3l3-3m0-6V4m0 0H9m3 0h3"
              />
            </svg>
            Download Struk
          </a>
        </div>

        <div className="mt-6 text-center">
          <a
            href="/"
            className="inline-block bg-coklat hover:bg-[#5a4c2d] text-white font-medium px-6 py-2 rounded-full transition"
          >
            Kembali ke Beranda
          </a>
        </div>
      </div>

      {/* Modal Lokasi */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4">
          <div className="bg-white p-6 rounded-xl max-w-lg w-full relative">
            <h2 className="text-xl font-bold mb-2">Lokasi Penyembelihan</h2>
            <p className="mb-3 text-sm text-gray-600">
              Jl. Dipati Ukur No.112, Lebakgede, Coblong, Kota Bandung
            </p>
            <iframe
              src="https://www.google.com/maps?q=Jl. Dipatiukur No.112, Kota Bandung&output=embed"
              width="100%"
              height="300"
              className="rounded"
              allowFullScreen
              loading="lazy"
            ></iframe>
            <button
              className="mt-4 px-4 py-2 bg-coklat text-white rounded hover:bg-[#5a4c2d]"
              onClick={() => setShowModal(false)}
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function DetailItem({ label, value, className = "", badgeColor = "" }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-gray-600 font-medium">{label}:</span>
      {badgeColor ? (
        <span
          className={`px-3 py-1 rounded-full text-sm font-semibold text-white ${badgeColor}`}
        >
          {value}
        </span>
      ) : (
        <span className={`text-gray-800 text-right ${className}`}>{value}</span>
      )}
    </div>
  );
}
