import { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";
import SpinnerHijau from "../components/SpinnerHijau";

export default function DetailQurbanPage() {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get("order_id");

  const [pemesanan, setPemesanan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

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
    <div className="min-h-screen flex items-center justify-center bg-gray-100 py-10 px-4">
      <div className="bg-white w-full max-w-xl p-6 rounded-2xl shadow-lg border">
        <h1 className="text-2xl sm:text-3xl font-bold text-coklat text-center mb-6">
          Detail Pemesanan Qurban
        </h1>

        <div className="space-y-3 text-sm sm:text-base">
          <DetailItem label="Order ID" value={pemesanan.order_id} />
          <DetailItem label="Nama" value={pemesanan.nama} />
          <DetailItem label="WhatsApp" value={pemesanan.whatsapp} />
          <DetailItem
            label="Harga"
            value={`Rp${pemesanan.harga.toLocaleString()}`}
          />
          <DetailItem
            label="Status"
            value={
              <span
                className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                  pemesanan.status === "Selesai"
                    ? "bg-green-500 text-white"
                    : "bg-yellow-400 text-white"
                }`}
              >
                {pemesanan.status}
              </span>
            }
          />
          <DetailItem label="Tanggal Qurban" value={pemesanan.tanggal_qurban} />
          <DetailItem
            label="Waktu Pesan"
            value={new Date(pemesanan.created_at).toLocaleString()}
          />
        </div>

        <div className="mt-6 space-y-3">
          <p className="text-sm text-gray-600 text-center">
            📄 Dokumentasi dan sertifikat tersedia di menu{" "}
            <span className="font-semibold text-coklat">Profile</span>
          </p>

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
            <button
              onClick={() => setShowModal(true)}
              className="text-blue-600 underline hover:text-blue-800"
            >
              Lihat Lokasi Penyembelihan
            </button>

            <a
              href={`http://localhost:8000/api/pemesanan/${pemesanan.id}/download-struk`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Download Struk Pemesanan
            </a>
          </div>
        </div>

        <div className="mt-8 text-center">
          <a
            href="/"
            className="bg-coklat hover:bg-[#5a4c2d] text-white px-6 py-2 rounded-full transition text-sm font-medium"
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

function DetailItem({ label, value }) {
  return (
    <div className="flex justify-between border-b pb-1">
      <span className="text-gray-600 font-medium">{label}</span>
      <span className="text-gray-800 text-right">{value}</span>
    </div>
  );
}
