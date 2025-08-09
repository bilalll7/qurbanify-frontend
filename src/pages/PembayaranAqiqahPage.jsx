import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";

const PembayaranAqiqahPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const paketId = searchParams.get("aqiqah");

  const [selectedPackage, setSelectedPackage] = useState(null);
  const [alamatList, setAlamatList] = useState([]);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    nama: "",
    whatsapp: "",
    email: "",
    tanggal_dikirim: "",
    alamat_id: "",
  });

  useEffect(() => {
    if (!paketId) {
      alert("Paket tidak ditemukan!");
      return navigate("/");
    }

    axios.get(`http://localhost:8000/api/aqiqahs`).then((res) => {
      const found = res.data.find((item) => item.id.toString() === paketId);
      if (!found) {
        alert("Paket Aqiqah tidak ditemukan.");
        navigate("/");
      } else {
        setSelectedPackage(found);
      }
    });

    const token = localStorage.getItem("token");
    axios
      .get("http://localhost:8000/api/alamat", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setAlamatList(res.data))
      .catch((err) => {
        console.error("Gagal ambil alamat:", err);
        alert("Gagal mengambil data alamat.");
      });
  }, [paketId, navigate]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://localhost:8000/api/payments-aqiqah",
        {
          ...formData,
          harga: selectedPackage.harga, // ✅ penting untuk dikirim ke backend
          paket_id: selectedPackage.id,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const snapToken = response.data.snap_token;

      window.snap.pay(snapToken, {
        onSuccess: function () {
          alert("Pembayaran berhasil!");
          navigate("/pesanan-aqiqah");
        },
        onPending: function () {
          alert("Menunggu pembayaran.");
          navigate("/pesanan-aqiqah");
        },
        onError: function () {
          alert("Pembayaran gagal!");
        },
      });
    } catch (error) {
      console.error("Gagal menyimpan pemesanan:", error);
      alert("Terjadi kesalahan saat menyimpan pesanan.");
    } finally {
      setLoading(false);
    }
  };

  if (!selectedPackage) return null;

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 font-poppins">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-coklat mb-4 text-center">
          Pembayaran Aqiqah
        </h1>

        {/* Detail Paket */}
        <div className="mb-6 border p-4 rounded-lg bg-gray-50">
          <h2 className="text-lg font-semibold mb-2 text-center">
            {selectedPackage.nama_paket}
          </h2>
          <img
            src={selectedPackage.gambar}
            alt={selectedPackage.nama_paket}
            className="h-40 object-contain mx-auto mb-3"
          />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm">Nama</label>
            <input
              type="text"
              name="nama"
              value={formData.nama}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
          <div>
            <label className="block text-sm">WhatsApp</label>
            <input
              type="text"
              name="whatsapp"
              value={formData.whatsapp}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
          <div>
            <label className="block text-sm">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
          <div>
            <label className="block text-sm">Tanggal Dikirim</label>
            <input
              type="date"
              name="tanggal_dikirim"
              value={formData.tanggal_dikirim}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
          <div>
            <label className="block text-sm">Pilih Alamat</label>
            <select
              name="alamat_id"
              value={formData.alamat_id}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
            >
              <option value="">-- Pilih Alamat --</option>
              {alamatList.map((alamat) => (
                <option key={alamat.id} value={alamat.id}>
                  {`${alamat.nama_jalan}, ${alamat.kecamatan}, ${alamat.kota}, ${alamat.provinsi}`}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm">Harga Paket</label>
            <input
              type="text"
              value={selectedPackage.harga}
              readOnly
              className="w-full border rounded px-3 py-2 bg-gray-100 text-gray-700"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full font-semibold py-2 rounded transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-coklat text-white hover:bg-[#5a4c2d]"
            }`}
          >
            {loading ? "Memproses..." : "Bayar Sekarang"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PembayaranAqiqahPage;
