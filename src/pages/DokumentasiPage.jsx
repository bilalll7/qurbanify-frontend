import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
axios.defaults.withCredentials = true;

export default function DokumentasiPage() {
  const [pemesanans, setPemesanans] = useState([]);
  const [galeri, setGaleri] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const navigate = useNavigate();

  const fetchData = () => {
    setLoading(true);
    const token = localStorage.getItem("token");

    axios.get("http://localhost:8000/sanctum/csrf-cookie").then(() => {
      Promise.all([
        axios.get("http://localhost:8000/api/pemesanan/selesai-user", {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
          withCredentials: true,
        }),
        axios.get("http://localhost:8000/api/dokumentasi-user", {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
          withCredentials: true,
        }),
      ])
        .then(([res1, res2]) => {
          setPemesanans(res1.data.data);
          setGaleri(res2.data);
        })
        .catch((err) => console.error("Gagal fetch:", err))
        .finally(() => {
          setLoading(false);
          setRefreshing(false);
        });
    });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleReload = () => {
    setRefreshing(true);
    fetchData();
  };

  const handleDownload = (id) => {
    window.open(`http://localhost:8000/api/sertifikat/${id}`, "_blank");
  };

  return (
    <div className="p-6 max-w-6xl mx-auto font-poppins mt-20">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-coklat border-b pb-2">
          Dokumentasi & Sertifikat
        </h1>
        <div className="flex gap-2">
          <button
            onClick={() => navigate("/")}
            className="text-sm bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded"
          >
            ← Beranda
          </button>
          <button
            onClick={handleReload}
            className="text-sm bg-coklat text-white px-4 py-2 rounded hover:bg-[#4e422a]"
          >
            {refreshing ? "Memuat..." : "↻ Muat Ulang"}
          </button>
        </div>
      </div>

      {/* Spinner jika loading */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="w-12 h-12 border-4 border-coklat border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <>
          {/* Galeri Dokumentasi */}
          <h2 className="text-xl font-semibold mb-4">Galeri Kegiatan</h2>
          {galeri.length === 0 ? (
            <p className="text-gray-500">Belum ada dokumentasi.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">
              {galeri.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl overflow-hidden shadow-md bg-white hover:shadow-lg transition"
                >
                  <div className="w-full h-48 overflow-hidden relative">
                    <img
                      src={item.gambar}
                      alt={item.judul}
                      className="w-full h-full object-contain transform hover:scale-105 transition duration-300"
                    />
                  </div>
                  <div className="p-3 text-center text-sm font-medium text-gray-700">
                    {item.judul}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Data Pemesanan */}
          <h2 className="text-xl font-semibold mb-4">Sertifikat Pemesanan</h2>
          {pemesanans.length === 0 ? (
            <div className="text-center text-gray-600 text-lg mt-10">
              <p>Belum ada data pemesanan yang selesai 😔</p>
            </div>
          ) : (
            <div className="grid gap-6">
              {pemesanans.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-gray-200 p-5 rounded-2xl shadow hover:shadow-lg transition"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-xl font-semibold text-gray-800">
                        {item.nama}
                      </p>
                      <p className="text-sm text-gray-500">
                        Order ID:{" "}
                        <span className="font-mono">{item.order_id}</span>
                      </p>
                    </div>
                    <button
                      onClick={() => handleDownload(item.id)}
                      className="bg-coklat text-white px-4 py-2 rounded-lg hover:bg-[#4e422a] transition"
                    >
                      Download Sertifikat
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
