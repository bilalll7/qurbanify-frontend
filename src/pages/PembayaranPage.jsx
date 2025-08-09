import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import SpinnerHijau from "../components/SpinnerHijau";

const PembayaranPage = () => {
  const [searchParams] = useSearchParams();
  const qurbanId = searchParams.get("qurban");
  const [qurban, setQurban] = useState(null);
  const [tanggalQurban, setTanggalQurban] = useState("");
  const [nama, setNama] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (qurbanId) {
      axios
        .get(`http://localhost:8000/api/qurbans/${qurbanId}`)
        .then((res) => setQurban(res.data))
        .catch((err) => console.error("Gagal fetch", err));
    }
  }, [qurbanId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nama || !whatsapp) return;
    if (!tanggalQurban) {
      alert("Silakan pilih tanggal qurban terlebih dahulu.");
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem("token"); // ambil token dari login
      const res = await axios.post(
        "http://localhost:8000/api/payments",
        {
          nama,
          whatsapp,
          harga: qurban.harga,
          tanggal_qurban: tanggalQurban,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const { snap_token } = res.data;

      // Panggil Midtrans Snap
      window.snap.pay(snap_token, {
        onSuccess: async function (result) {
          alert("Pembayaran sukses!");
          console.log(result);

          try {
            // Kirim data pemesanan ke backend
            await axios.post(
              "http://localhost:8000/api/pemesanan",
              {
                nama,
                whatsapp,
                harga: qurban.harga,
                order_id: result.order_id,
                status: result.status,
                tanggal_qurban: tanggalQurban, // ✅ Tambahkan ini
              },
              {
                headers: {
                  Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
              }
            );

            // Redirect ke halaman riwayat atau konfirmasi

            window.location.href = "http://localhost:5173/pesanan"; // Ganti dengan path halaman kamu
          } catch (error) {
            console.error("Gagal menyimpan ke database:", error);
            alert("Terjadi kesalahan saat menyimpan data pemesanan.");
          }
        },
        onPending: function (result) {
          alert("Menunggu pembayaran...");
          console.log(result);
        },
        onError: function (result) {
          alert("Terjadi kesalahan!");
          console.error(result);
        },
      });
    } catch (err) {
      console.error("Gagal memulai pembayaran:", err);
      alert("Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Inject script Snap Midtrans
    const script = document.createElement("script");
    script.src = "https://app.sandbox.midtrans.com/snap/snap.js";
    script.setAttribute("data-client-key", "Mid-client-xBGPHQMuC2Bc8wZv"); // Ganti dengan Client Key Midtrans kamu
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  if (!qurban) return <SpinnerHijau />;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 font-poppins px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-semibold text-center text-green-700 mb-4">
          {qurban.nama_paket}
        </h1>

        {qurban.gambar && (
          <img
            src={qurban.gambar}
            alt={qurban.nama_paket}
            className="w-full h-60 object-cover rounded-xl shadow mb-6"
          />
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nama
            </label>
            <input
              type="text"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Masukkan nama lengkap"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nomor WhatsApp
            </label>
            <input
              type="text"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="08xxxx"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Pilih Tanggal Qurban
            </label>
            <select
              value={tanggalQurban}
              onChange={(e) => setTanggalQurban(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">-- Pilih Tanggal --</option>
              <option value="10 Dzulhijjah">10 Dzulhijjah</option>
              <option value="11 Dzulhijjah">11 Dzulhijjah</option>
              <option value="12 Dzulhijjah">12 Dzulhijjah</option>
              <option value="13 Dzulhijjah">13 Dzulhijjah</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Harga Paket
            </label>
            <input
              type="text"
              value={`Rp ${qurban.harga.toLocaleString()}`}
              disabled
              className="w-full px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-700 cursor-not-allowed"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-green-600 text-white font-medium py-2 px-4 rounded-lg hover:bg-green-700 transition ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Memproses..." : "Bayar Sekarang"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PembayaranPage;
